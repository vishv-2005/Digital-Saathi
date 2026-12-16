#!/usr/bin/env bash
# Forced SSH command. No shell expansion of the original command.
set -euo pipefail
cd /home/ubuntu/digital-saathi
[[ $(hostname) == digital-saathi-vnic ]]
read -ra args <<< "${SSH_ORIGINAL_COMMAND:-}"
case "${args[0]:-}" in
  check)
    [[ ${#args[@]} == 1 ]]
    exec sudo -n /opt/digital-saathi/deploy.sh check
    ;;
  deploy|rollback) exec sudo -n /opt/digital-saathi/deploy.sh "${args[@]}" ;;
  *) exit 64 ;;
esac
