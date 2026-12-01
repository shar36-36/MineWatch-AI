# MineWatch AI

Experimental environmental monitoring using satellite imagery, deep learning and multi-agent intelligence.

## Overview

MineWatch AI explores predicted land-cover changes in Singrauli, India, using Sentinel-2 imagery from 6 March 2020 and 5 March 2025.

## Architecture

Sentinel-2 imagery → U-Net / ResNet34 segmentation → geospatial change detection → LangGraph multi-agent analysis → FastAPI → React dashboard.

The dashboard serves precomputed research and agent outputs; it does not execute inference or agents on demand.

## Technology

PyTorch, LoveDA, Rasterio, NumPy, LangGraph, Groq, FastAPI, React, TypeScript, Vite, GSAP and Recharts.

## Model evaluation

| Metric | Result |
|---|---:|
| Baseline mIoU | 41.99% |
| Advanced mIoU | 48.37% |
| Improvement | +6.38 percentage points |
| Pixel accuracy | 67.81% |
| Barren IoU | 27.72% |

Evaluated on the LoveDA validation dataset (1,669 images). The advanced model was trained on 2,522 images; best epoch: 21. Barren IoU declined from 29.08% despite the overall improvement.

## Case study results

| Metric | Predicted result |
|---|---:|
| Common valid study area | 493.09 km² |
| Land-cover change | 44.56% |
| Changed area | 219.71 km² |
| Newly predicted barren land | 101.25 km² |
| Vegetation-to-barren transition | 46.74 km² |
| Net barren increase | 89.41 km² |
| Net agricultural decline | 86.47 km² |

Gross pixel transitions differ from net class-area changes.

## Features

- Cinematic satellite exploration
- Interactive before-and-after comparison and segmentation
- Change detection maps and API-driven statistics
- Multi-agent analysis and downloadable report
- Model performance and training graphs

## Run locally

Backend (from project root):

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m uvicorn main:app --port 8000
```

API documentation: http://localhost:8000/docs

Frontend (in a separate terminal, from project root):

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:5173. Research outputs are served from `public/data/` by the backend.

## Scientific limitations

The model has not been independently validated on the target Sentinel-2 imagery. Domain shift, seasonal variation and classification errors may affect predictions. Barren land does not necessarily indicate mining. Predicted changes do not establish environmental damage. Verification priority is a prototype heuristic, not a confirmed risk rating. Decorative photographs are not scientific imagery of the study area.

## Future development

- On-demand satellite processing and model inference
- Live agent execution
- Independent geospatial validation

## Contributors

| Developer | Contribution |
|---|---|
| [Srisharada K](https://github.com/SHAR36-36) | Model training and frontend development |
| [Saidhanya V](https://github.com/Dhanya006) | Data preprocessing and agent development |

## Project status

Experimental research prototype. Third-party image attribution and redistribution permissions should be verified before public release.

## Image Credits & Attribution

### Decorative Imagery

| Image | Creator / Source | License |
|---|---|---|
| Blue Marble 2012 | NASA/NOAA/GSFC/Suomi NPP/VIIRS/Norman Kuring — [Original source](https://www.nasa.gov/image-article/blue-marble-2012/) | Public Domain |
| India Satellite Imagery | NASA Blue Marble — [Original source](https://commons.wikimedia.org/wiki/File:India_BMNG.jpg) | Public Domain |
| Bingham Canyon Mine, 2018 | Eric Prado — [Original source](https://commons.wikimedia.org/wiki/File:Bingham_Canyon_Mine,_2018.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Gouthamkhani Opencast Coal Mine | Nskjnv — [Original source](https://commons.wikimedia.org/wiki/File:Gouthamkhani_singareni_opencast.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

Images are used for decorative and illustrative purposes. Website presentation may include cropping, scaling and visual styling. The dashboard photograph has been converted to WebP format. Adapted Creative Commons images retain their respective licenses.

Decorative photographs do not constitute scientific evidence of the Singrauli study area.

### Scientific Satellite Imagery

Contains modified Copernicus Sentinel-2 data (2020, 2025), processed for experimental land-cover segmentation and environmental change analysis.

### Research Dataset

LoveDA — Land-cover Domain Adaptive Semantic Segmentation Dataset.

### Disclaimer

MineWatch AI is a non-commercial academic research prototype. Use of third-party imagery does not imply endorsement by the respective creators or organisations.
