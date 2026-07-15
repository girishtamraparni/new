import os
import requests
import urllib3
from services.data_service import get_version, create_version, update_status

# Suppress SSL warnings — Baryon uses self-signed cert
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

BARYON_BASE_URL = os.getenv('BARYON_API_URL', 'https://volga.com/baryon')
BARYON_API_TOKEN = os.getenv('BARYON_API_TOKEN', '')


def _headers():
    return {'Authorization': f'Bearer {BARYON_API_TOKEN}'}


def get_sc_metadata(sc_version):
    """Fetch metadata for a given SC version. Returns package list from checksums."""
    url = f'{BARYON_BASE_URL}/content/metadata?version={sc_version}'
    try:
        response = requests.get(url, headers=_headers(), verify=False, timeout=10)
        response.raise_for_status()
        data = response.json()

        # Extract package names from checksums (exclude SC.zip)
        packages = []
        for filepath in data.get('checksums', {}):
            if filepath != 'SC.zip':
                packages.append(filepath.split('/')[-1])

        return packages
    except Exception as e:
        print(f'[Baryon] Error fetching metadata for {sc_version}: {e}')
        return []


def poll_baryon():
    """Poll Baryon results endpoint for new HX SC versions."""
    if not BARYON_API_TOKEN or 'your_volga' in BARYON_API_TOKEN:
        print('[Baryon] API token not configured — polling skipped. Update BARYON_API_TOKEN in .env')
        return

    try:
        print('[Baryon] Polling for new HX SC versions...')
        url = f'{BARYON_BASE_URL}/results/'
        response = requests.get(url, headers=_headers(), verify=False, timeout=10)
        response.raise_for_status()
        entries = response.json()

        # Handle both list and dict responses
        if isinstance(entries, dict):
            entries = entries.get('results', entries.get('data', []))

        for entry in entries:
            # Only process HX CREATE_CONTENT_BRANCH entries
            build_type = entry.get('build_type') or entry.get('Build type', '')
            if build_type != 'CREATE_CONTENT_BRANCH':
                continue

            sc_version = entry.get('predicted_version') or entry.get('real_version') or \
                         entry.get('Predicted Version') or entry.get('Real Version')
            if not sc_version:
                continue

            # Skip if already tracked
            if get_version(sc_version):
                continue

            print(f'[Baryon] New SC version detected: {sc_version}')

            # Fetch package list from metadata
            packages = get_sc_metadata(sc_version)

            created = create_version(
                version=sc_version,
                created_by=entry.get('created_by') or entry.get('Created By', ''),
                created_at=entry.get('created_at') or entry.get('Created at (UTC)'),
                jira_ticket=entry.get('jira_ticket') or entry.get('JIRA Ticket', ''),
                bayon_task_id=entry.get('bayon_task_id') or entry.get('Bayon Task ID', '')
            )

            # Store dev content from metadata if available
            if created and packages:
                update_status(
                    version=sc_version,
                    status='CREATED',
                    message=f'SC version {sc_version} has been created in Baryon',
                    branch='dev',
                    contents=packages
                )

    except Exception as e:
        print(f'[Baryon] Polling error: {e}')
