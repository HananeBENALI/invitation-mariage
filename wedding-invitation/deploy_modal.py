"""Publication du site compilé avec la commande modal deploy deploy_modal.py."""

from pathlib import Path

import modal

app = modal.App("invitation-mariage")
dist = Path(__file__).resolve().parent / "dist"
image = (
    modal.Image.debian_slim(python_version="3.13")
    .pip_install("starlette>=1.0,<2")
    .add_local_dir(str(dist), remote_path="/srv/invitation")
)


def create_site(directory: str):
    from starlette.applications import Starlette
    from starlette.routing import Mount
    from starlette.staticfiles import StaticFiles

    files = StaticFiles(directory=directory, html=True)
    return Starlette(routes=[Mount("/", app=files)])


@app.function(image=image)
@modal.concurrent(max_inputs=32)
@modal.asgi_app()
def site():
    return create_site("/srv/invitation")
