.PHONY: install dev build build-playground publish clean shell

install:
	docker compose run --rm app npm install

dev:
	docker compose up

down:
	docker compose down

build:
	docker compose run --rm app npm run build

build-playground:
	docker compose run --rm app npm run build:playground

login:
	docker compose run --rm -it app npm login

publish:
	docker compose run --rm -e NPM_TOKEN app sh -c 'echo "//registry.npmjs.org/:_authToken=$${NPM_TOKEN}" > /root/.npmrc && npm publish'

clean:
	docker compose run --rm app sh -c "rm -rf dist node_modules"

shell:
	docker compose run --rm app sh
