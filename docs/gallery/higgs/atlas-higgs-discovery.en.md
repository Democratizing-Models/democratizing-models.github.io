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
    analysis_core_hours: 35
    data_input_mb: 1329
    external_frameworks: 1
    software_stack_lines: 100
    citation_count: 10000
---

# ATLAS · Higgs discovery, 2012

Re-run the statistical scan behind the 2012 discovery of the Higgs boson: 148 serialized likelihoods, one per tested mass, give the exclusion limits, the local $p_0$ and the fitted signal strength from 110 to 600 GeV.

!!! info "Reproduction status"

    **Reported reproduction**. Independent validation pending. Status updated 2026-12-22.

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

Upper limits on $\mu$ use the same likelihood with the $CL_s$ prescription: a value of $\mu$ is excluded at 95% confidence level when $CL_s<5\%$, and a Higgs-boson mass is excluded when the limit is below $\mu=1$. This needs fits at several fixed values of $\mu$ per mass, to the observed data and to a background-only Asimov dataset.

The fits for $p_0$ and $\hat\mu$ at one mass take a few minutes on one core, and that scan ran in under an hour on a laptop. The limits need about ten times as many fits and were run on a cluster for convenience.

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

**Objective:** $CL_s$ 95% limit on the signal strength, observed and expected local $p_0$, and best-fit signal strength as functions of $m_H$ from the public HS3 workspaces of the 2012 ATLAS Higgs-boson search, corresponding to Figure 7 of the discovery paper

**Scope and limitations:** The scan was rerun at all 148 mass points with a released ROOT version. For $p_0$ and $\hat\mu$ it agrees with the reference results that ATLAS published with the workspaces to within $10^{-4}$ standard deviations in significance. For the limits ATLAS provides no reference numbers, so the comparison is with the published figures and with the excluded mass ranges quoted in the paper. The expected limit and its bands coincide with the published ones, the excluded mass ranges agree, and between 110 and 150 GeV the observed limit agrees to within 2% with the combined limit shown in the auxiliary material of the paper. The observed curve in Figure 7(a) itself is reproduced above about 150 GeV, but between about 117 and 128 GeV the rerun differs from it; this is still being investigated (see below). The rerun uses the same engine as the ATLAS notebook, ROOT/xRooFit, so this is a rerun of the released workflow with different software versions and not yet a comparison between independent implementations. The comparisons with published figures use the images and the curves read from their vector versions, not published numbers. The global significance and the mass measurement are not reproduced; the mass measurement and the per-channel results would need models that the release does not contain. Independent audit pending.

## Concrete reproduction target

The targets are the three panels of Figure 7: (a) the observed and expected $CL_s$ limits on the signal strength, (b) the observed and expected local $p_0$, and (c) the best-fit signal strength, of the [discovery paper](https://doi.org/10.1016/j.physletb.2012.08.020), over the full mass range from 110 to 600 GeV. The quantitative reference is the table of results (`results/hypopoints.csv`) that ATLAS distributes with the [notebook of the release](https://gitlab.cern.ch/atlas/open-data/higgs-discovery-workspaces), which lists $\hat\mu$, its uncertainty, and the observed and expected $p_0$ at each mass. It does not contain limits.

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

**$CL_s$ limits.** The limits are asymptotic $CL_s$ limits with the test statistic $\tilde q_\mu$, obtained with xRooFit by searching for the value of $\mu$ with $CL_s=5\%$, separately for the observed limit and for the median and the $\pm1\sigma$ and $\pm2\sigma$ quantiles of the background-only expectation, to a relative precision of 1%. For this scan the range of $\mu$ was changed from $[-3,3]$ in the files to $[0,10]$, because the $+2\sigma$ expected limit exceeds 3 at 600 GeV. The excluded mass ranges, from linear interpolation between the tested masses to where the limit crosses $\mu=1$, agree with the paper:

| 95% CL exclusion | This rerun | Discovery paper |
|---|---|---|
| Observed | 111.0–121.9 GeV and 130.5–559 GeV | 111–122 GeV and 131–559 GeV |
| Expected without a signal | 110–581 GeV | 110–582 GeV |

Two published figures show the combined limit. The [auxiliary material](https://atlas.web.cern.ch/Atlas/GROUPS/PHYSICS/PAPERS/HIGG-2012-27/) of the paper contains the limits of the individual channels and of their combination between 110 and 150 GeV (auxiliary Figure 16b). Read from the vector version of that figure, the combined curves agree with the rerun at all 51 tested masses in this range: the observed limit to within 1.7% (0.6% root mean square) and the expected limit to within 0.7%. Both have their maximum at 126 GeV, with an observed limit of 1.89 in the rerun and 1.90 in the figure.

Overlaid on Figure 7(a), the expected limit and both bands of the rerun coincide with the published ones over the full mass range, and the observed limit coincides above about 150 GeV. Between about 117 and 128 GeV the observed curve of Figure 7(a) differs from the rerun: it has its maximum about 1 GeV higher, at a value of about 1.7, and a shallower minimum near 120 GeV. The observed $p_0$ and the best-fit signal strength show no comparable difference. We have not yet established how the observed curve of Figure 7(a) differs in its inputs or settings from the one in the auxiliary figure; the rerun values are stable against the precision of the limit search.

**Fit quality.** All 296 fits to the observed data, with $\mu$ free and with $\mu=0$ at each of the 148 masses, converged with status 0 and an accurate covariance matrix (quality 3). The limit scan evaluated 3240 hypothesis points in total, all with status 0.

**Cost.** A single mass point at 110 GeV, the largest model, takes about 2 minutes on one core and 2 GB of memory. The full scan took 51 minutes of wall time and 10.4 core-hours on a laptop with a 14-core CPU, with up to 14 fits in parallel; at that load the individual fits are two to four times slower than a single fit on an idle machine. The limit scan took 25 core-hours of fits, run as four 40-core jobs of about 25 minutes each on the Hummel-2 cluster of Universität Hamburg; the slowest mass point took 26 minutes. The 148 workspaces are 1.33 GB in total.

**Checks.** All 148 files were downloaded from the Open Data record and verified against its Adler-32 checksums. The numbers and the figures of the rerun on this page are produced from the rerun results, which are available as tables: [$p_0$ and $\hat\mu$](../../assets/gallery/atlas-higgs-discovery/result_hypopoints_rerun.csv) in the format of the ATLAS reference, and the [limits](../../assets/gallery/atlas-higgs-discovery/result_cls_limits_rerun.csv). The limits at 126.5 GeV were computed both on the cluster and on a laptop, with identical results to four digits. The scripts of the rerun are not yet publicly released; the ATLAS notebook linked above performs the same scan.

## Figures

![ATLAS · Higgs discovery, 2012: rerun of the discovery scan from the public HS3 workspaces](../../assets/gallery/atlas-higgs-discovery/result_discovery_scan.png)

*Rerun of the scan with ROOT 6.42.02/xRooFit at the 148 mass hypotheses, drawn in the layout of the published figure below. (a) Observed $CL_s$ 95% limit on the signal strength, and the expected limit without a signal with its $\pm1\sigma$ and $\pm2\sigma$ bands. (b) Observed local $p_0$ and the median expected for a SM Higgs boson at each mass. (c) Best-fit signal strength with its HESSE uncertainty. The panels have the same axis ranges and the same position in the image as in the published figure, and both images have the same size, so they can be overlaid directly.*

![ATLAS · Higgs discovery, 2012: published Figure 7 of the discovery paper](../../assets/gallery/atlas-higgs-discovery/target_local_p0.png)

*Reference: Figure 7 of the publication cited below (ATLAS Collaboration). The band in (c) is the interval $-2\ln\lambda(\mu)<1$, whereas the rerun shows the HESSE uncertainty.*

![ATLAS · Higgs discovery, 2012: difference between the rerun and the ATLAS reference results](../../assets/gallery/atlas-higgs-discovery/result_crosscheck_reference.png)

*Cross-check of the rerun against the reference results distributed by ATLAS with the workspaces, at each of the 148 mass hypotheses. Top: difference in observed and expected local significance. Bottom: difference in the best-fit signal strength. Note the scales of the vertical axes: the differences are shown in units of $10^{-5}$ standard deviations (top) and $10^{-7}$ in $\hat\mu$ (bottom), far below anything visible in the figures above.*

![ATLAS · Higgs discovery, 2012: limits of the rerun compared with the combined limit in the auxiliary material of the paper](../../assets/gallery/atlas-higgs-discovery/result_limit_vs_fig16b.png)

*$CL_s$ 95% limits of the rerun (markers) at the 51 mass hypotheses between 110 and 150 GeV, compared with the combined observed and expected limits of auxiliary Figure 16b of the discovery paper (lines; ATLAS Collaboration, read from the vector version of the figure on the public page of the paper). Bottom: relative difference in percent.*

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
