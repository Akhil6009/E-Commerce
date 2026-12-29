.PHONY: install run dev freeze clean test help

install:
	python -m pip install -r requirements.txt

run:
	./.venv/bin/python -m uvicorn main:app

dev:
	./.venv/bin/python -m uvicorn main:app --reload

freeze:
	python -m pip freeze > requirements.txt

test:
	python -m pytest

help:
	@echo "Available commands: install run dev freeze clean test help"