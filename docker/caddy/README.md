# [CADDY](https://caddyserver.com/docs/caddyfile) REVERSE PROXY

## Password Hashing

```bash
caddy hash-password --plaintext 'your-password'
```

In Container:
```bash
docker-compose exec -it caddy caddy hash-password --plaintext 'your-password'
```
