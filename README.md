# web_project

Веб-приложение для бронирования услуг автосервиса.

## Быстрый запуск

### Требования
- Docker Desktop (https://www.docker.com/products/docker-desktop/)
- Git

### Запуск одной командой

```bash
git clone https://github.com/Leonid141/autopro-service.git
cd autopro-service

docker-compose up --build - Пересобрать образы и запустить
docker-compose up --build -d - Пересобрать и запустить в фоне
docker-compose up - Запуск с логами в терминале
docker-compose up -d - Запуск в фоне (без логов)
docker-compose stop - Остановить контейнеры (данные сохраняются)
docker-compose down - Остановить и удалить контейнеры
docker-compose down -v - Остановить + удалить контейнеры + volume с БД
docker-compose ps - Узнать статус контейнеров