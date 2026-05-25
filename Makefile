.PHONY: install dev build clean shell

install:
	docker compose run --rm app npm install

dev:
	docker compose up

build:
	docker compose run --rm app npm run build

clean:
	docker compose run --rm app sh -c "rm -rf dist node_modules"

shell:
	docker compose run --rm app sh
