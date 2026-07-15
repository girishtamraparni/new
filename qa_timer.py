from datetime import datetime, timezone
from services.data_service import get_all_versions, update_status


def check_qa_timer():
    versions = get_all_versions()
    now = datetime.now(timezone.utc)

    for v in versions:
        if v['status'] != 'CREATED' or v.get('qa_timer_fired'):
            continue

        created_at = datetime.fromisoformat(v['created_at'].replace('Z', '+00:00'))
        elapsed_minutes = (now - created_at).total_seconds() / 60

        if elapsed_minutes >= 30:
            print(f'[QA Timer] Firing for SC version {v["version"]}')
            update_status(
                version=v['version'],
                status='QA_INITIAL_TESTING',
                message=f'QA team has started initial testing for SC version {v["version"]}',
                qa_timer_fired=True
            )
