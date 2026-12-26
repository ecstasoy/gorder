.PHONY: gen
gen: genproto genopenapi

.PHONY: genproto
genproto:
	@./scripts/genproto.sh

.PHONY: genopenapi
genopenapi:
	@./scripts/genopenapi.sh

.PHONY: fmt
fmt:
	@find internal -name '*.go' ! -name '*.gen.go' ! -name '*.pb.go' -exec goimports -l -w {} +

.PHONY: lint-new
lint-new:
	@NEW_FROM=origin/main ./scripts/lint.sh

.PHONY: lint
lint:
	@./scripts/lint.sh

.PHONY: seed-stock-mock
seed-stock-mock:
	mysql -h 127.0.0.1 -P 3307 -u root -proot < scripts/seed-stock-mock.sql

.PHONY: lab-test lab-export lab-package lab-preview
lab-test:
	node scripts/lab/public-data.mjs
	node --test scripts/lab/*.test.*

lab-export: lab-test
	node scripts/lab/export.mjs

lab-package: lab-test
	node scripts/lab/package.mjs "$(VERSION)"

LAB_PREVIEW_PORT ?= 19087
lab-preview: lab-export
	@echo "Preview http://127.0.0.1:$(LAB_PREVIEW_PORT)/showcase/preview/"
	python3 -m http.server $(LAB_PREVIEW_PORT) --bind 127.0.0.1 --directory dist
