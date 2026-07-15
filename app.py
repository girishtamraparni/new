import os
from datetime import datetime, timezone
from dotenv import load_dotenv
from flask import Flask, jsonify, request, render_template, abort
from apscheduler.schedulers.background import BackgroundScheduler

load_dotenv()

app = Flask(__name__)

# ── helpers ──────────────────────────────────────────────────────────────────

def jenkins_auth():
    secret = os.getenv('WEBHOOK_SECRET', '')
    if not secret:
        return  # auth disabled
    auth = request.headers.get('Authorization', '')
    if auth != f'Bearer {secret}':
        abort(401)


# ── frontend ─────────────────────────────────────────────────────────────────

@app.route('/')
def index():
    return render_template('index.html')


# ── SC versions API ───────────────────────────────────────────────────────────

@app.route('/api/sc-versions', methods=['GET'])
def api_get_versions():
    from services.data_service import get_all_versions
    return jsonify({'success': True, 'data': get_all_versions()})


@app.route('/api/sc-versions/<version>', methods=['GET'])
def api_get_version(version):
    from services.data_service import get_version
    v = get_version(version)
    if not v:
        return jsonify({'success': False, 'message': 'SC version not found'}), 404
    return jsonify({'success': True, 'data': v})


@app.route('/api/sc-versions', methods=['POST'])
def api_create_version():
    from services.data_service import create_version
    body = request.get_json() or {}
    version = body.get('version', '').strip()
    if not version:
        return jsonify({'success': False, 'message': 'version is required'}), 400

    entry = create_version(
        version=version,
        created_by=body.get('created_by', ''),
        jira_ticket=body.get('jira_ticket', ''),
        bayon_task_id=body.get('bayon_task_id', ''),
        product=body.get('product', 'HX')
    )
    if entry is None:
        return jsonify({'success': False, 'message': 'SC version already exists'}), 409
    return jsonify({'success': True, 'data': entry}), 201


@app.route('/api/sc-versions/<version>/status', methods=['PUT'])
def api_update_status(version):
    from services.data_service import update_status
    body = request.get_json() or {}
    status = body.get('status', '').strip()
    if not status:
        return jsonify({'success': False, 'message': 'status is required'}), 400

    updated = update_status(version, status, body.get('message', f'Status updated to {status}'))
    if not updated:
        return jsonify({'success': False, 'message': 'SC version not found'}), 404
    return jsonify({'success': True, 'data': updated})


# ── Jenkins webhook endpoints ─────────────────────────────────────────────────

@app.route('/api/jenkins/health', methods=['GET'])
def jenkins_health():
    return jsonify({'success': True, 'message': 'Jenkins webhook endpoint is up'})


# Triggered by: IOCCommit Jenkins job
# Marks SC version as committed to dev branch
@app.route('/api/jenkins/IOCCommit', methods=['POST'])
def jenkins_ioc_commit():
    jenkins_auth()
    from services.data_service import get_version, update_status
    body = request.get_json() or {}
    sc_version = body.get('sc_version', '').strip()
    if not sc_version:
        return jsonify({'success': False, 'message': 'sc_version is required'}), 400
    if not get_version(sc_version):
        return jsonify({'success': False, 'message': 'SC version not found'}), 404

    updated = update_status(
        version=sc_version,
        status='DEV_COMMITTED',
        message=f'SC version {sc_version} has been committed in the dev branch',
        branch='dev',
        contents=body.get('contents', [])
    )
    print(f'[Jenkins] IOCCommit: SC {sc_version} committed to dev branch')
    return jsonify({'success': True, 'data': updated})


# Triggered by: Merge-Dev-QA Jenkins job (runs ~6:30am next day)
# Marks SC version packages as available in QA branch
@app.route('/api/jenkins/Merge-Dev-QA', methods=['POST'])
def jenkins_dev_to_qa():
    jenkins_auth()
    from services.data_service import get_version, update_status
    body = request.get_json() or {}
    sc_version = body.get('sc_version', '').strip()
    if not sc_version:
        return jsonify({'success': False, 'message': 'sc_version is required'}), 400
    if not get_version(sc_version):
        return jsonify({'success': False, 'message': 'SC version not found'}), 404

    updated = update_status(
        version=sc_version,
        status='QA_BRANCH',
        message=f'Packages of SC version {sc_version} are in QA branch for QA testing',
        branch='qa',
        contents=body.get('contents', [])
    )
    print(f'[Jenkins] Merge-Dev-QA: SC {sc_version} packages in QA branch')
    return jsonify({'success': True, 'data': updated})


# Triggered by: hx-deploy-cloud-prod Jenkins job
# Marks SC version as released to production
@app.route('/api/jenkins/hx-deploy-cloud-prod', methods=['POST'])
def jenkins_hx_deploy_cloud_prod():
    jenkins_auth()
    from services.data_service import get_version, update_status
    body = request.get_json() or {}
    sc_version = body.get('sc_version', '').strip()
    if not sc_version:
        return jsonify({'success': False, 'message': 'sc_version is required'}), 400
    if not get_version(sc_version):
        return jsonify({'success': False, 'message': 'SC version not found'}), 404

    updated = update_status(
        version=sc_version,
        status='PRODUCTION_RELEASED',
        message=f'SC version {sc_version} has been released to production',
        branch='prod',
        contents=body.get('contents', [])
    )
    print(f'[Jenkins] hx-deploy-cloud-prod: SC {sc_version} released to production')
    return jsonify({'success': True, 'data': updated})


# Triggered by: PROD_SC_Release_Report Jenkins job
# Updates the prod content list for an SC version (what was released)
@app.route('/api/jenkins/prod-sc-release-report', methods=['POST'])
def jenkins_prod_sc_release_report():
    jenkins_auth()
    from services.data_service import get_version, update_status
    body = request.get_json() or {}
    sc_version = body.get('sc_version', '').strip()
    if not sc_version:
        return jsonify({'success': False, 'message': 'sc_version is required'}), 400
    if not get_version(sc_version):
        return jsonify({'success': False, 'message': 'SC version not found'}), 404

    updated = update_status(
        version=sc_version,
        status='PRODUCTION_RELEASED',
        message=f'PROD_SC_Release_Report: SC version {sc_version} content list updated',
        branch='prod',
        contents=body.get('contents', [])
    )
    print(f'[Jenkins] PROD_SC_Release_Report: SC {sc_version} prod content updated')
    return jsonify({'success': True, 'data': updated})


@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'success': True, 'message': 'HX Release Dashboard is running',
                    'timestamp': datetime.now(timezone.utc).isoformat()})


# ── scheduler ─────────────────────────────────────────────────────────────────

def start_scheduler():
    from services.baryon_service import poll_baryon
    from services.qa_timer import check_qa_timer

    poll_interval = int(os.getenv('BARYON_POLL_INTERVAL_MINUTES', '5'))
    scheduler = BackgroundScheduler()
    scheduler.add_job(poll_baryon, 'interval', minutes=poll_interval, id='baryon_poller')
    scheduler.add_job(check_qa_timer, 'interval', minutes=1, id='qa_timer')
    scheduler.start()
    print(f'[Scheduler] Baryon poller every {poll_interval} min | QA timer every 1 min')
    poll_baryon()


# ── main ──────────────────────────────────────────────────────────────────────

if __name__ == '__main__':
    port = int(os.getenv('FLASK_PORT', 5000))
    start_scheduler()
    print(f'\n  HX Release Dashboard running at http://localhost:{port}\n')
    app.run(host='0.0.0.0', port=port, debug=False, use_reloader=False)
