---
title: ATLAS · Higgs discovery, 2012
analysis_profile:
  category: pdf
  field: "Collider likelihoods"
  reason: "Each HS3 workspace specifies the combined probability model of all search channels at one tested Higgs-boson mass, with its auxiliary constraints, and is evaluated directly by a likelihood engine."
  note: "Approximate analysis-scale values; parameter count is the largest of the 148 models"
  metrics:
    forward_model_core_hours: 0.1
    parameter_count: 569
    analysis_core_hours: 10
    data_input_mb: 1329
    external_frameworks: 1
    software_stack_lines: 100
    citation_count: 10000
---

# ATLAS · Higgs discovery, 2012

Re-run the statistical scan behind the 2012 discovery of the Higgs boson: 148 serialized likelihoods, one per tested mass, give the local $p_0$ and the fitted signal strength from 110 to 600 GeV.

!!! info "Reproduction status"

    **Reported reproduction**. Independent validation pending. Status updated 2026-12-21.

## Physics context

The Higgs boson is the particle excitation of the Higgs field. In the Standard Model (SM), this field is responsible for electroweak symmetry breaking: it gives the $W$ and $Z$ bosons their masses, and quarks and charged leptons acquire their masses through Yukawa interactions with the same field. Until 2012 it was the last particle of the Standard Model that had not been observed, and its mass was not predicted by the theory.

ATLAS searched for the Higgs boson through the particles it decays into, over a wide range of possible masses. Other processes produce the same final states, so the search looks for an excess of events over the expected background. The result combined about 4.8 fb$^{-1}$ of proton–proton collisions at $\sqrt{s}=7$ TeV recorded in 2011 with about 5.8 fb$^{-1}$ at $\sqrt{s}=8$ TeV recorded in 2012.

A discovery is a statement that the data are extremely unlikely under the background-only hypothesis. ATLAS quantified this with the local $p_0$: the probability that background alone fluctuates to an excess at least as signal-like as the one observed, at a fixed Higgs-boson mass hypothesis $m_H$. The [discovery paper](https://arxiv.org/abs/1207.7214) reported an excess near 126 GeV with a local significance of 5.9 standard deviations ($p_0=1.7\times10^{-9}$), and a fitted signal strength of $\hat\mu=1.4\pm0.3$ at 126 GeV, where $\mu=1$ is the SM prediction. [CMS](https://arxiv.org/abs/1207.7235) reported a compatible observation at the same time. Both collaborations first presented their results on 4 July 2012 in the CERN seminar [“Latest update in the search for the Higgs boson”](https://indico.cern.ch/event/197461/), with the ATLAS results shown by Fabiola Gianotti and the CMS results by Joseph Incandela.

In 2026, ATLAS released the likelihoods of this scan in HS3 format on the [CERN Open Data Portal](https://opendata.cern/record/atlas-170042), together with an educational notebook. This page re-runs the scan from that release.

## Statistical model

There is one model per tested mass: 148 workspaces for $m_H$ between 110 and 600 GeV, in steps of 0.5 GeV around the excess and up to 20 GeV at the highest masses. Each is a simultaneous likelihood over all search channels that are sensitive at that mass, so the set of channels changes along the scan:

| Search channel | Mass range [GeV] | Data | Channels in the likelihood |
|---|---|---|---|
| $H\to ZZ^{(*)}\to 4\ell$ | 110–600 | 2011 + 2012 | 8 |
| $H\to\gamma\gamma$ | 110–150 | 2011 + 2012 | 20 |
| $H\to WW^{(*)}\to\ell\nu\ell\nu$ | 110–600 | 2011; 2012 up to 200 GeV ($e\mu$ only) | 56 up to 200 GeV, 42 up to 300 GeV, 30 above |
| $H\to\tau\tau$ | 110–150 | 2011 | 12 |
| $VH$, $H\to b\bar b$ | 110–130 | 2011 | 3 |
| $H\to ZZ\to\ell\ell\nu\nu$ | 200–600 | 2011 | 4 |
| $H\to ZZ\to\ell\ell qq$ | 200–600 | 2011 | 2 |
| $H\to WW\to\ell\nu qq$ | 300–600 | 2011 | 6 |

The channel counts include signal and control regions. In total a model has between 50 channels (above 300 GeV) and 99 channels (110 to 130 GeV).

Most channels are stacks of histograms: signal and background templates are summed into the expected counts per bin, and each template is subject to normalization and shape variations and to free normalization factors. The $H\to\gamma\gamma$ categories and the $H\to WW\to\ell\nu qq$ channels instead use analytic shapes in the reconstructed mass: Crystal Ball and Gaussian functions for the $\gamma\gamma$ signal, and exponential, Bernstein-polynomial and similar functions for the backgrounds.

Every model has a single parameter of interest, the signal strength $\mu$, which scales the SM Higgs-boson signal in all channels at once: $\mu=0$ is the background-only hypothesis and $\mu=1$ the SM Higgs boson at the tested mass. All other parameters are nuisance parameters, constrained by auxiliary measurements where applicable:

| Mass range [GeV] | Channels | Nuisance parameters | Auxiliary measurements |
|---|---|---|---|
| 110–130 | 99 | 568 | 517 |
| 131–150 | 96 | 451 | 400 |
| 152–198 | 64 | 212–214 | 206–208 |
| 200–295 | 56–70 | 257–372 | 255–368 |
| 300–600 | 50–62 | 219–326 | 217–324 |

At each mass, two fits to the observed data are compared: one with $\mu$ fixed to zero and one with $\mu$ free. With $\hat\mu$ the best-fit signal strength and the nuisance parameters $\theta$ profiled in both fits, the test statistic is

$$
t_0 = 2\left[\mathrm{NLL}\bigl(0,\hat{\hat\theta}(0)\bigr)-\mathrm{NLL}\bigl(\hat\mu,\hat\theta\bigr)\right],
\qquad
p_0 \simeq 1-\Phi\bigl(\operatorname{sgn}(\hat\mu)\sqrt{t_0}\bigr),
$$

where the second expression is the [asymptotic approximation](https://arxiv.org/abs/1007.1727) and $\Phi$ is the cumulative distribution function of the standard normal distribution. The median $p_0$ expected for a SM Higgs boson is obtained in the same way from an Asimov dataset generated at $\mu=1$.

The fits at one mass take a few minutes on one core, and the whole scan ran in under an hour on a laptop; no cluster is needed.

## Model ingredients

To evaluate these likelihoods yourself, you need the pieces listed below. All of them are contained in the HS3 JSON files of the Open Data release (see [Model artifact](#model-artifact)); no further inputs are required.

- **Channels and observables.** The signal and control regions of every search channel at the tested mass, with their binning or the range of the reconstructed mass.
- **Signal and background models.** Template histograms with their statistical uncertainties for the histogram-based channels, and the analytic signal and background shapes with their parameters for the others.
- **Systematic variations.** For each prediction, the modifiers that describe how it changes when a nuisance parameter is shifted. A nuisance parameter that appears in several samples or channels correlates them, including across the 2011 and 2012 datasets.
- **Constraints.** The auxiliary terms that constrain each nuisance parameter, and their nominal global-observable values (`nominalGlobs`).
- **Free parameters.** The signal strength $\mu$, and the unconstrained background normalizations and shape parameters, with their allowed ranges.
- **Observed data.** The combined observed dataset `combData` in all channels, and an Asimov dataset `asimovData`.
- **Reference parameter values.** Saved parameter points, such as `bestUncondObserved` and `bestCondObserved` for the two fits to the observed data, which serve as validation points for a new implementation.

The workspaces are a pruned version of the original models. Not part of the release, and not needed to evaluate the likelihoods, are the event-level data, the simulation and the event selection that produced the histograms and shapes. The mass is not a parameter: each file is a separate model, so a likelihood that is continuous in $m_H$ is not available.

## Reproduction objective and evidence

**Objective:** Observed and expected local $p_0$ and best-fit signal strength as functions of $m_H$ from the public HS3 workspaces of the 2012 ATLAS Higgs-boson search, corresponding to Figure 7(b) and 7(c) of the discovery paper

**Scope and limitations:** The scan was rerun at all 148 mass points with a released ROOT version and agrees with the reference results that ATLAS published with the workspaces to within $10^{-4}$ standard deviations in significance. Both use the same engine, ROOT/xRooFit, so this is a rerun of the released workflow with different software versions and not yet a comparison between independent implementations. The comparison with the published figure is visual, and the significance at the minimum is compared with the number quoted in the paper. The $CL_s$ limits of Figure 7(a), the global significance and the mass measurement are not reproduced; the mass measurement and the per-channel results would need models that the release does not contain. Independent audit pending.

## Concrete reproduction target

The targets are Figure 7(b), the observed and expected local $p_0$, and Figure 7(c), the best-fit signal strength, of the [discovery paper](https://doi.org/10.1016/j.physletb.2012.08.020), over the full mass range from 110 to 600 GeV. The quantitative reference is the table of results (`results/hypopoints.csv`) that ATLAS distributes with the [notebook of the release](https://gitlab.cern.ch/atlas/open-data/higgs-discovery-workspaces), which lists $\hat\mu$, its uncertainty, and the observed and expected $p_0$ at each mass.

## Released model and reported checks

| | Workspace | Software |
|---|---|---|
| This rerun | HS3 0.3, as released, all 148 files | ROOT 6.42.02 from conda-forge with its built-in xRooFit, default fit configuration |
| ATLAS reference | HS3 0.3, as released | Table `results/hypopoints.csv` at revision [`bacee2b`](https://gitlab.cern.ch/atlas/open-data/higgs-discovery-workspaces/-/tree/bacee2bb3545f7465bde8c03eea46b3fb902e388) of the release repository |

The rerun follows the workflow of the ATLAS notebook. For each file it loads the workspace with xRooFit, restores the nominal global observables (`nominalGlobs`), builds the negative log-likelihood of the model `ModelConfig` on the dataset `combData`, and evaluates a hypothesis point with null hypothesis $\mu=0$ and alternative $\mu=1$. This gives $\hat\mu$ with its HESSE uncertainty, the observed asymptotic $p_0$, and the median expected $p_0$. Each mass point runs in a fresh process.

**Agreement with the ATLAS reference.** Across all 148 mass points, the largest differences between the rerun and the reference table are

| Quantity | Largest difference |
|---|---|
| Best-fit signal strength $\hat\mu$ | $3\times10^{-8}$ |
| Uncertainty of $\hat\mu$ | $3\times10^{-7}$ |
| Observed $p_0$ (relative) | $6\times10^{-7}$ |
| Expected $p_0$ (relative) | $3\times10^{-4}$ |
| Observed significance | $6\times10^{-7}$ σ |
| Expected significance | $6\times10^{-5}$ σ |

The expected $p_0$ differs by more than $10^{-5}$ at six mass points, most at 300 GeV; everywhere else, and for all observed quantities, the agreement is at the level of the fit tolerance.

**The excess.** The smallest observed $p_0$ is at $m_H=126.5$ GeV:

| At $m_H=126.5$ GeV | This rerun | Discovery paper |
|---|---|---|
| Observed local $p_0$ | $1.24\times10^{-9}$ | $1.7\times10^{-9}$ (for 5.9σ) |
| Observed local significance | 5.96σ | 6.0σ; 5.9σ with energy-scale and resolution uncertainties |
| Expected local significance for a SM Higgs boson | 4.91σ | 4.9σ |

At 126 GeV the rerun gives $\hat\mu=1.38\pm0.28$, and the paper quotes $\hat\mu=1.4\pm0.3$. The paper finds the largest local significance, 6.0σ, at 126.5 GeV, and states that uncertainties in the energy resolution and energy scale of photons and electrons reduce it to 5.9σ, the number that corresponds to $p_0=1.7\times10^{-9}$.

**Fit quality.** All 296 fits to the observed data, with $\mu$ free and with $\mu=0$ at each of the 148 masses, converged with status 0 and an accurate covariance matrix (quality 3).

**Cost.** A single mass point at 110 GeV, the largest model, takes about 2 minutes on one core and 2 GB of memory. The full scan took 51 minutes of wall time and 10.4 core-hours on a laptop with a 14-core CPU, with up to 14 fits in parallel; at that load the individual fits are two to four times slower than a single fit on an idle machine. The 148 workspaces are 1.33 GB in total.

**Other engines.** The same files were offered to pyhs3. Version 0.5.0 does not accept the HS3 0.3 files, and the development version ([`dce3682`](https://github.com/scipp-atlas/pyhs3/commit/dce3682b2e9d38aae46c4227ed804c4311bd48c9)) rejects only the `interpolation0d` functions (tested on the 110 GeV file), which occur in the 77 files below 152 GeV and from 300 GeV. A second, independent evaluation of these likelihoods is therefore still open.

**Checks.** All 148 files were downloaded from the Open Data record and verified against its Adler-32 checksums. The numbers and the first figure on this page are produced from the rerun results, which are available as a [table](../../assets/gallery/atlas-higgs-discovery/result_hypopoints_rerun.csv) in the format of the ATLAS reference. The scripts of the rerun are not yet publicly released; the ATLAS notebook linked above performs the same scan.

## Figures

![ATLAS · Higgs discovery, 2012: rerun of the discovery scan from the public HS3 workspaces](../../assets/gallery/atlas-higgs-discovery/result_discovery_scan.png)

*Rerun of the scan with ROOT 6.42.02/xRooFit at the 148 mass hypotheses. Top: observed local $p_0$ and the median expected for a SM Higgs boson at each mass. Middle: best-fit signal strength with its HESSE uncertainty. Bottom: difference in significance between the rerun and the reference results distributed by ATLAS.*

![ATLAS · Higgs discovery, 2012: published Figure 7 of the discovery paper](../../assets/gallery/atlas-higgs-discovery/target_local_p0.png)

*Reference: Figure 7 of the publication cited below (ATLAS Collaboration). Panels (b) and (c), the local $p_0$ and the best-fit signal strength, are the ones reproduced above; the band in (c) is the interval $-2\ln\lambda(\mu)<1$, whereas the rerun shows the HESSE uncertainty. Panel (a), the $CL_s$ limit, is not reproduced.*

## Model artifact

The models are the 148 HS3 workspaces of the CERN Open Data record [atlas-170042](https://opendata.cern/record/atlas-170042) ([DOI: 10.7483/OPENDATA.ATLAS.HXFZ.YUKB](https://doi.org/10.7483/OPENDATA.ATLAS.HXFZ.YUKB)), released under CC0. The file name gives the tested mass in GeV with an underscore as decimal point, so `126_5.json` is the model for 126.5 GeV. The metadata of the files report HS3 version 0.3 and an export with ROOT 6.43.01. The record lists size and Adler-32 checksum of every file; for the three files around the excess:

| File | Size [bytes] | SHA-256 |
|---|---|---|
| `125.json` | 12656299 | `3db432a19e02eb829f7c6d8fab0bf94704aa2e3fc939cbeed7b6694359672e32` |
| `126.json` | 12721282 | `f6449e4ec5a92cccf3f45f7c4a91eb644685ee093afd4d2eb98aad6ed4e4cb37` |
| `126_5.json` | 12727510 | `ff1f414b26344e187078f8357087098d0e2f56e22ff78bd85053648bf0d71a51` |

The [release repository](https://gitlab.cern.ch/atlas/open-data/higgs-discovery-workspaces) provides the notebook, a download script and the reference results. The HS3 format is described in [Burgard et al.](https://arxiv.org/abs/2606.01760).

## Acknowledgements

The physics context, the description of the workflow and the reference results on this page draw on the record and the notebook of the ATLAS Open Data release, which are available under CC0. Please cite the release and the discovery paper when using the workspaces, following the [ATLAS Open Data citation policy](https://opendata.atlas.cern/docs/documentation/ethical_legal/citation_policy).

## Publications

- **Observation of a new particle in the search for the Standard Model Higgs boson with the ATLAS detector at the LHC** (2012) · [DOI: 10.1016/j.physletb.2012.08.020](https://doi.org/10.1016/j.physletb.2012.08.020) · [arXiv:1207.7214](https://arxiv.org/abs/1207.7214)
- **HS3 workspaces and notebook for the 2012 ATLAS Higgs boson discovery scan** (2026) · ATLAS Collaboration, CERN Open Data Portal · [DOI: 10.7483/OPENDATA.ATLAS.HXFZ.YUKB](https://doi.org/10.7483/OPENDATA.ATLAS.HXFZ.YUKB)
- **Observation of a new boson at a mass of 125 GeV with the CMS experiment at the LHC** (2012) · [DOI: 10.1016/j.physletb.2012.08.021](https://doi.org/10.1016/j.physletb.2012.08.021) · [arXiv:1207.7235](https://arxiv.org/abs/1207.7235)
- **Asymptotic formulae for likelihood-based tests of new physics** (2011) · [DOI: 10.1140/epjc/s10052-011-1554-0](https://doi.org/10.1140/epjc/s10052-011-1554-0) · [arXiv:1007.1727](https://arxiv.org/abs/1007.1727)

## Talks and announcements

- **Latest update in the search for the Higgs boson** · CERN seminar, 4 July 2012 · talks by Joseph Incandela (CMS), Fabiola Gianotti (ATLAS) and Rolf Heuer (conclusion) · [indico.cern.ch/event/197461](https://indico.cern.ch/event/197461/)

[Back to model gallery](../index.md)
