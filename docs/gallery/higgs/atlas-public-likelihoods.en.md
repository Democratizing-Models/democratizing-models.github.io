---
analysis_profile:
  category: pdf
  field: "Collider likelihoods"
  reason: "The HS3 workspace specifies Poisson channel probabilities and auxiliary constraints, evaluated directly by likelihood engines."
  note: "Approximate analysis-scale values"
  metrics:
    forward_model_core_hours: 0.1
    parameter_count: 495
    analysis_core_hours: 0.33
    data_input_mb: 10
    external_frameworks: 2
    software_stack_lines: 1000
    citation_count: 10
---

title: ATLAS · VH, H -> WW* likelihood

# ATLAS · $VH$, $H\to WW^*$ likelihood

Explore how one serialized likelihood connects 14 analysis channels and reproduces the $WH$ and $ZH$ signal strengths in two independent implementations.

!!! info "Reproduction status"

    **Reported reproduction**. Independent validation pending. Status updated 2026-12-17.

## Statistical model

Signal and background templates are modified by systematic parameters and summed into expected counts. Poisson terms and auxiliary constraints form the combined likelihood.

Profile the $WH$ and $ZH$ signal strengths with ROOT/xRooFit and pyhs3 + iminuit, and compare fitted yields and confidence intervals.

## Model ingredients

Reusing this model requires the ingredients below. Availability and limitations
are described in the reproduction evidence.

- Channels and histograms
- systematic modifiers, normalizations, nuisance constraints and correlations
- signal-strength parameters
- validation points and source-release identity.

## Reproduction objective and evidence

**Objective:** Two-POI profile likelihood and post-fit yields from the public $VH$, $H\to WW^*$ HS3 workspace

**Scope and limitations:** Both engines reproduce the observed $WH$ and $ZH$ profile likelihoods and the post-fit yields in eight signal regions from the public workspace, and agree with each other closely. The comparison is between two implementations of the same serialized model and is not a quantitative comparison with the published intervals. Independent audit pending. The two engines start from different versions of the workspace (see below), so their profiles can differ slightly. The HS3 0.2 input is an archived copy of the HEPData resource; byte identity with the HEPData download has not been established. The full pyhs3 minimization and scan are archived results; they were not rerun for the reported checks.

## Concrete reproduction target

The concrete target is associated $WH$ and $ZH$ production with $H\to WW^*$, using a 14-channel model and two signal-strength parameters, $\mu_{WH}$ and $\mu_{ZH}$. The observed data are fitted with ROOT/xRooFit and with pyhs3 + iminuit, and the profile likelihoods of the two parameters and the post-fit yields in eight signal regions are compared. The [HEPData release](https://www.hepdata.net/record/resource/3969484?landing_page=true) is the publication-side provenance link. This workspace represents this measurement; it does not reproduce the historical Higgs discovery combination.

## Released model and reported checks

| Backend | Workspace | Software |
|---|---|---|
| ROOT/xRooFit | HS3 0.3, the first ROOT export of the 0.2 file | ROOT 6.43.01 ([`f8df20d`](https://github.com/Phmonski/root_fork/commit/f8df20d869ab48debeb596d61440b8374b8e6535)), xRooFit v0.0.5, Minuit2 Migrad, strategy 2, tolerance 0.001 |
| pyhs3 + iminuit | HS3 0.2, the archived analysis copy | [pyhs3 `56527f2`](https://github.com/scipp-atlas/pyhs3/commit/56527f28f50355d121b0e072af05ff315f2abc90), iminuit 2.32.0, Migrad, strategy 1, tolerance 0.1, 100,000 calls |

Both fits use the observed data and start from the unconditional best-fit snapshot `SnSh_AllVars_Unconditional_obsData`. The first export to HS3 0.3 merged 20 pairs of duplicate `normsys` modifiers; their products agree with the exported factors at the interpolation endpoints, but the interpolation in between can change. The pyhs3 run uses the 0.2 file with two historical compatibility adjustments: it renames duplicate modifier graph nodes while keeping their parameter references, and it adds the channel-level Barlow–Beeston lite terms. The combined figure zeroes the two profiles separately and compares them at shared scan coordinates.

**Signal strengths.** The unconditional best fits and the 68 % intervals from the xRooFit profiles ($2\Delta\mathrm{NLL}=1$) are

| | xRooFit | pyhs3 + iminuit |
|---|---|---|
| $\mu_{WH}$ | 0.4756 (−0.2940 +0.3141) | 0.4759 |
| $\mu_{ZH}$ | 1.6061 (−0.4538 +0.5165) | 1.6062 |

The difference between the two profiles is at most about $1.4\times10^{-3}$ in $2\Delta\mathrm{NLL}$ and is largest for $\mu_{WH}$ near zero; it is shown in the lower panel of the first figure below.

**Post-fit yields.** Each engine evaluates the signal-region yields at its own unconditional combined fit. The totals, summed over the bins of each region, are

| Signal region | Observed | xRooFit total | pyhs3 total | Largest bin difference |
|---|---|---|---|---|
| $VH$ 2ℓ | 1788 | 1777.124 | 1777.082 | $9\times10^{-5}$ |
| $WH$ SS 2ℓ, $e\mu$ | 5906 | 5950.023 | 5950.016 | $2\times10^{-5}$ |
| $WH$ SS 2ℓ, $ee$ | 3233 | 3204.599 | 3204.617 | $2\times10^{-5}$ |
| $WH$ SS 2ℓ, $\mu\mu$ | 2438 | 2422.173 | 2422.183 | $2\times10^{-5}$ |
| $ZH$ 1 SFOS | 79 | 80.225 | 80.225 | $5\times10^{-5}$ |
| $ZH$ 2 SFOS | 316 | 325.734 | 325.740 | $3\times10^{-5}$ |
| $WH$ 3ℓ, Z-dependent | 88 | 91.872 | 91.869 | $3\times10^{-4}$ |
| $WH$ 3ℓ, Z-dominated | 1237 | 1205.064 | 1205.056 | $2\times10^{-5}$ |

The last column is the largest relative difference between the two engines in any bin of the region.

**Cost.** An xRooFit profile point takes about 2 s. The pyhs3 likelihood, with 253 free parameters, takes about 100 minutes to compile, and the unconditional fit then takes about 6 minutes. The full pyhs3 scan is a several-hour job.

**Checks.** The reproduction bundle was checked by rendering the figures from the saved results, rerunning the xRooFit scan, reproducing the pyhs3 likelihood at its saved fit point, and recomputing the eight pyhs3 signal-region yields. The reproduction scripts and saved results are not yet publicly released.

## Figures

![ATLAS · VH, H → WW*: reported reproduction figure](../../assets/gallery/atlas-public-likelihoods/result_hww_profile_likelihoods.png)

*Observed $WH$ and $ZH$ signal-strength profiles for the combined 14-channel likelihood. The solid curves use ROOT/xRooFit with the HS3 0.3 re-export. The dashed curves use the archived pyhs3 + iminuit fit to the original HS3 0.2 input. The lower panel shows the difference in the normalized profiles.*

![ATLAS · VH, H → WW*: reference objective figure](../../assets/gallery/atlas-public-likelihoods/target_profile_likelihoods.png)

*Reference figure from the publication cited below.*

![ATLAS: reported post-fit signal-region yield comparison](../../assets/gallery/atlas-public-likelihoods/result_hww_postfit_validation.png)

*Observed counts and post-fit predictions in the three-lepton, Z-dominated signal region, at the xRooFit combined best fit. The total is 1205.064 events in xRooFit and 1205.056 in pyhs3, with 1237 observed. Both totals use the corresponding unconditional fit across all channels.*

## Model artifact

The model is the HS3 workspace released as [HEPData resource 3969484](https://www.hepdata.net/record/resource/3969484?landing_page=true) ([DOI](https://doi.org/10.17182/hepdata.157861.v1/r1)). The workspace data are CC0 on HEPData. Cite the workspace version together with each backend:

| Version | SHA-256 |
|---|---|
| HS3 0.2, archived analysis copy (pyhs3 input) | `e2d35b50e157d593f810e08f2bf51f59c120e2cd922d014fe1a2799426fa93aa` |
| HS3 0.3, ROOT's first export of the 0.2 file (xRooFit input) | `a3bab6f617b7cac4b7058fdcaf82a9b781aaa12a0f1f8f53e5df5d72083faeaa` |

The HS3 format is described in [Burgard et al.](https://arxiv.org/abs/2606.01760).

## Publications

- **Measurements of the production cross-sections of a Higgs boson in association with a vector boson and decaying into WW* with the ATLAS detector at $\sqrt{s}=13$ TeV** (2025) · [DOI: 10.1007/JHEP08(2025)034](https://doi.org/10.1007/JHEP08(2025)034) · [arXiv:2503.19420](https://arxiv.org/abs/2503.19420)

[Back to model gallery](../index.md)
