# Photon OS

Die Anwendung werden Containerisiert auf einer VM mit Photon OS ausgeführt.

## Struktur

Es existieren zwei User _sydney_ hat Root rechte und ist und kann SSH benutzen.
Darüber kann man auch den User _runner_ benutzer dieser wird von der Pipeline benutzt um die Anwednung zu deployen.

## Container

Alle laufenden Container Stacks können mittels `docker-compose ls` localisiert werden.
Die konfigurationen sind auch unter _/docker/_ in diesem Repo zu finden.

## Updates

Komplett Update:

```bash
sudo tdnf update -y && sudo tdnf upgrade -y && sudo tdnf autoremove -y
```
