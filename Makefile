.PHONY: install dev build build-playground clean shell

install:
	docker compose run --rm app npm install

dev:
	docker compose up

build:
	docker compose run --rm app npm run build

build-playground:
	docker compose run --rm app npm run build:playground

clean:
	docker compose run --rm app sh -c "rm -rf dist node_modules"

shell:
	docker compose run --rm app sh
