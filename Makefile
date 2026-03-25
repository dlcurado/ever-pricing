.PHONY: dev prod down logs

dev:
	cd backend && npm run start:dev
	cd bff && npm run start:dev
	cd frontend && npm run dev

prod:
	docker compose up -d --build

down:
	docker compose down -v

logs:
	docker compose logs -f

stack:
	make prod
