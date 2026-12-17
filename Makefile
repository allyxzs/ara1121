.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1121 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1121 demo

grafico:
	./bin/ara1121 grafico > assets/grafico.svg

serve:
	./bin/ara1121 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1121 grafico > /tmp/ara1121-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1121-grafico-check.svg
	./bin/ara1121 demo > /dev/null
	./bin/ara1121 guide exemplo/consulta.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
