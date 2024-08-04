# Gitlab

## CI/CD

### Deploy Process

Beispiel für automatisches Deployment über SSH Zugriff auf [Medium](https://karol-filipczuk.medium.com/gitlab-ci-cd-pipeline-run-script-via-ssh-to-remote-server-9594f326bc2f).

### Gitlab Runner

Wir benutzten den Gitlab-runner in einem Container.
Der Container muss **privileged** sein und den **docker.sock** gemounted haben.

```yml
# docker-compose.yml

version: '3.8'

services:
  runner:
    image: gitlab/gitlab-runner:alpine
    container_name: gitlab-server
    restart: unless-stopped
    volumes:
     - config:/etc/gitlab-runner
     - /var/run/docker.sock:/var/run/docker.sock
    privileged: true

volumes:
  config:

```

1. Wenn der Container gestartet ist muss sich mit einem Docker **execute** in die Shell des Container verbunden werden. 
2. Aus dieser Shell wird der Container dann mit *gitlab-runner register* 
  1. Dabei werden Gitlab Server URL und name des Runner gewählt 
  2. wird der executer auf **docker** gesetzt
  3. wird das image auf **docker:edge-git** gesetzt
3. Die **config.toml** muss danach nochmal richtig angepasst werden.
   Wichtig ist dabei der *executer*, *privileged* und das *keine Volumes* definiert sind.

```toml
# config.toml

concurrent = 1
check_interval = 0
shutdown_timeout = 0

[session_server]
  session_timeout = 1800

[[runners]]
  name = "<runner-name>"
  url = "https://gitlab.w-hs.de"
  id = 134
  token = "<token>"
  token_obtained_at = 2024-05-05T13:56:28Z
  token_expires_at = 0001-01-01T00:00:00Z
  executor = "docker"
  [runners.custom_build_dir]
  [runners.cache]
    MaxUploadedArchiveSize = 0
    [runners.cache.s3]
    [runners.cache.gcs]
    [runners.cache.azure]
  [runners.docker]
    tls_verify = false
    image = "docker:edge-git"
    privileged = true
    # disable_entrypoint_overwrite = false
    # oom_kill_disable = false
    # disable_cache = false
    volumes = []
    # shm_size = 0
    # network_mtu = 0
```
