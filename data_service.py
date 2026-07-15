import json
import os
from datetime import datetime, timezone

DATA_FILE = os.path.join(os.path.dirname(__file__), '..', 'data', 'sc_versions.json')


def _read():
    with open(DATA_FILE, 'r') as f:
        return json.load(f)


def _write(data):
    with open(DATA_FILE, 'w') as f:
        json.dump(data, f, indent=2)


def get_all_versions():
    return _read()['sc_versions']


def get_version(version):
    return next((v for v in _read()['sc_versions'] if v['version'] == version), None)


def create_version(version, created_by='', created_at=None, jira_ticket='', bayon_task_id='', product='HX'):
    data = _read()
    # Version numbers can repeat across products — key is (version, product)
    if any(v['version'] == version and v.get('product', 'HX') == product for v in data['sc_versions']):
        return None

    now = created_at or datetime.now(timezone.utc).isoformat()
    entry = {
        'version': version,
        'product': product,
        'created_by': created_by,
        'created_at': now,
        'jira_ticket': jira_ticket,
        'bayon_task_id': bayon_task_id,
        'status': 'CREATED',
        'qa_timer_fired': False,
        'status_history': [
            {
                'status': 'CREATED',
                'timestamp': now,
                'message': f'SC version {version} has been created in Baryon'
            }
        ],
        'contents': {'dev': [], 'qa': [], 'prod': []}
    }
    data['sc_versions'].insert(0, entry)
    _write(data)
    return entry


def update_status(version, status, message, branch=None, contents=None, qa_timer_fired=None):
    data = _read()
    idx = next((i for i, v in enumerate(data['sc_versions']) if v['version'] == version), None)
    if idx is None:
        return None

    data['sc_versions'][idx]['status'] = status
    data['sc_versions'][idx]['status_history'].append({
        'status': status,
        'timestamp': datetime.now(timezone.utc).isoformat(),
        'message': message
    })
    if branch and contents is not None:
        data['sc_versions'][idx]['contents'][branch] = contents
    if qa_timer_fired is not None:
        data['sc_versions'][idx]['qa_timer_fired'] = qa_timer_fired

    _write(data)
    return data['sc_versions'][idx]
