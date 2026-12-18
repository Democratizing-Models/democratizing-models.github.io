---
gallery_widget: icecube-source-correlation/forward-folding
analysis_profile:
  category: pdf
  field: "Astroparticle physics"
  reason: "An explicit unbinned likelihood models signal and background. Scrambling or trials corrections calibrate significance, not the forward density."
  note: "Values for a single position on the sky. Total workload depends on the desired resolution."
  metrics:
    forward_model_core_hours: 0.00001
    parameter_count: 2
    analysis_core_hours: 0.3
    data_input_mb: 2400
    external_frameworks: 1
    software_stack_lines: 50000
    citation_count: 10
---

# IceCube · Source correlations

Combine public neutrino events and detector response with source catalogues in a sky likelihood.

!!! info "Reproduction status"

    **Scoped**. Independent validation pending. Status updated 2026-07-17.

## What does one track tell us?

Take a galaxy such as NGC 1068 and fix its position from a catalogue. A track
passes close to that position on the sky. How much does it favour the galaxy
over the background? Two tracks at the same angular distance can give very
different answers. Their directional precision can differ, and one may have an
energy rarely seen in background events at that declination.

!!! example "Follow one track through the analysis"

    The interactive examples share one **synthetic** sample from a single
    detector period. The source position, events and detector response are
    illustrative. We added a cluster near the source to make it easy to inspect.

### Read the event table

IceCube records light from charged particles in the ice. For this search a
reconstructed muon track gives an estimate of the incoming neutrino direction
and an energy proxy. Here is track 1 in the analysis table.

| Period | Right ascension | Declination | Angular error | $\log_{10}(E_{\rm rec}/\mathrm{GeV})$ |
| --- | ---: | ---: | ---: | ---: |
| A | 181.2° | +0.5° | 0.8° | 3.25 |

<button class="ice-term" popovertarget="ice-ra">Right ascension</button> and
<button class="ice-term" popovertarget="ice-dec">declination</button> locate
the reconstructed track on the sky. The last column corresponds to about
1.8 TeV of reconstructed muon energy. The parent neutrino energy is unknown.
The observation period selects the appropriate detector calibration and exposure.

<div popover id="ice-ra" class="ice-definition"><strong>Right ascension α</strong><p>Celestial longitude, measured eastward from the vernal equinox. The scale wraps at 360°, so 359° and 1° are only 2° apart along the equator.</p><button popovertarget="ice-ra" popovertargetaction="hide">Close</button></div>

<div popover id="ice-dec" class="ice-definition"><strong>Declination δ</strong><p>Celestial latitude, measured from the celestial equator towards the north pole. At the South Pole, a source at fixed declination stays at a fixed elevation as Earth rotates. This determines how much Earth a neutrino crosses before reaching the detector.</p><button popovertarget="ice-dec" popovertargetaction="hide">Close</button></div>

### Match the track to a source

Compute the <button class="ice-term" popovertarget="ice-psi">angular displacement</button>
$\psi$ from the two sky positions. For a hypothetical source at
$(180^\circ,0^\circ)$ the row above gives $\psi\simeq1.3^\circ$.
The reported angular error $\sigma=0.8^\circ$ belongs to the track.
Changing the catalogue source changes $\psi$ while leaving $\sigma$ fixed.

<div popover id="ice-psi" class="ice-definition"><strong>Angular displacement ψ</strong><p>The angle between the catalogue direction and the reconstructed arrival direction, measured along a great circle. In detector simulations the true neutrino direction takes the place of the catalogue direction.</p><button popovertarget="ice-psi" popovertargetaction="hide">Close</button></div>

The outgoing muon can deviate from the neutrino direction even if its track
is reconstructed perfectly. A point-source analysis therefore needs a
calibration connecting the reported track error to the distribution of
offsets from the true neutrino direction.

The cross marks the example source. Change the radius to see which tracks
lie nearby. Select a track number to follow its reconstructed energy through
the calculation below. The blue strip shows its declination belt.

<div class="ice-widget" id="ice-tracks"></div>

??? note "From two directions to a spatial density"

    With angles in radians, compute
    $\cos\psi=\sin\delta\sin\delta_s+\cos\delta\cos\delta_s\cos(\alpha-\alpha_s)$.
    Clip the result to $[-1,1]$ before applying the inverse cosine.

    For small offsets and a calibrated isotropic width, a tangent-plane
    approximation per steradian is
    $S_\Omega\simeq\exp[-\psi^2/(2\sigma^2)]/(2\pi\sigma^2)$.
    A histogram in radial offset instead integrates over rings of solid
    angle $2\pi\sin\psi\,d\psi$. This distinction matters when using a
    tabulated point-spread function.

### Predict the reconstructed energy distribution

The source model supplies a trial neutrino flux $\phi(E_\nu)\propto E_\nu^{-\gamma}$.
The experiment supplies two different ingredients for each detector period.

1. **How many neutrinos would yield selected tracks?** At the source declination,
   multiply the flux integrated over each true-energy bin by the
   <button class="ice-term" popovertarget="ice-area">effective area</button>
   and the detector livetime. This gives expected counts by true energy.
2. **Where would those tracks appear in the table?** Redistribute each count
   across reconstructed bins using the
   <button class="ice-term" popovertarget="ice-response">instrument response</button>.
   Sum the contributions to each output bin and normalize to get the signal shape.

<div popover id="ice-area" class="ice-definition"><strong>Effective area</strong><p>The equivalent collecting area that converts incident flux to selected event rate. It depends on energy and direction through Earth absorption, interaction probability, muon propagation and event selection.</p><button popovertarget="ice-area" popovertargetaction="hide">Close</button></div>

<div popover id="ice-response" class="ice-definition"><strong>Instrument response</strong><p>For a selected neutrino at given true energy and declination, the joint distribution of reconstructed energy, directional offset and estimated angular error. Summing over the last two gives the energy migration used here.</p><button popovertarget="ice-response" popovertargetaction="hide">Close</button></div>

**How does the detector smear the spectrum?** Each column of the migration
matrix describes one true neutrino energy bin. Read down that column to see
where those tracks can be reconstructed. The probabilities sum to one.

Multiply the incident flux fractions by the relative effective areas and
normalize the result to obtain the accepted fractions. To predict a reconstructed bin, read **across** its row. Multiply each
probability by the accepted fraction above it, then add the products.
This is the binned form of forward folding. Vary $\gamma$ to change the
input spectrum while keeping the detector response fixed.

<div class="ice-widget" id="ice-fold"></div>

??? note "Array operations and units"

    For livetime $T$, bin-averaged area $A_j$ and migration probabilities
    $R_{kj}$ with $\sum_k R_{kj}=1$, compute

    $$w_j=T A_j\int_{E_j}^{E_{j+1}}\phi(E)\,dE,\qquad q_k=\sum_j R_{kj}w_j.$$

    Use matching area units in flux and acceptance. Integrating over
    $y=\log_{10}(E/\mathrm{GeV})$ requires $dE=E\ln(10)\,dy$.
    For $x=\log_{10}(E_{\rm rec}/\mathrm{GeV})$ the signal density in bin
    $k$ is $q_k/(\Delta x_k\sum_l q_l)$. For multiple periods, retain the
    expected totals to apportion the signal yield between periods.

### Estimate the background from the tracks

At the South Pole, Earth's rotation makes time-averaged exposure approximately
uniform in right ascension for a steady search with good time coverage.
Use tracks at **all right ascensions** in a declination belt to estimate
how common the example energy is there. A small circle around the source
answers a different question, namely which events are close to it.

Keep the joint histogram in $x$ and $u=\sin\delta$. Detector selection and
the atmospheric background vary with declination. Averaging the energy
distribution over the whole sky would lose that dependence.

The belt includes the candidate events. Compare its energy distribution
with the folded prediction at the same reconstructed energy. These are
fractions per energy bin. The angular information enters separately.

<div class="ice-widget" id="ice-background"></div>

??? note "Put signal and background on the same measure"

    Since $d\Omega=d\alpha\,du$, a histogram with counts $H_{kl}$ from
    $N$ tracks gives $B_{kl}=H_{kl}/(2\pi N\Delta x_k\Delta u_l)$ per
    unit $x$ and steradian. A sparse or empty bin needs a validated
    smoothing or pooling prescription before fitting.

    In a simplified model conditional on the track error, use
    $S_i\simeq S_\Omega(\psi_i\mid\sigma_i)S_x(x_i\mid\delta_s,\gamma)$
    and approximate the background as independent of the error estimate.
    This factorization discards correlations present in the joint response.

### Fit one position, then scan

For a single period and fixed sample size, evaluate both densities at each
track and maximize

$$\ell(n_s,\gamma)=\sum_i\log\left[\frac{n_s}{N}S_i(\gamma)+\left(1-\frac{n_s}{N}\right)B_i\right].$$

Here $n_s$ is the expected signal count in the sample. The demo's circle
only highlights tracks. Restricting the fit to that circle would require
renormalizing both densities there and redefining the yield.

At $n_s=0$ the spectral index drops out. To assess the most significant
position in a scan, repeat the same search on background trials, for
example by scrambling right ascensions when the exposure assumption holds.
Compare the observed maximum with the distribution of trial maxima.

## Reproduction objective and evidence

The target is a sky map, catalogue significances and parameter estimates,
including posterior samples for a Bayesian analysis. The intended input is
[IceTracks-DR2 (2008–2022)](https://doi.org/10.7910/DVN/MMIIZA).
See the [IceCube release notes](https://icecube.wisc.edu/data-releases/2026/05/icecube-second-track-data-release-icetracks-dr2-data-from-2008-2022-for-neutrino-source-searches/)
and [SkyLLH](https://github.com/icecube/skyllh) for the reference software.
The real-data fit, comparison with SkyLLH and trials calibration remain open.

## Figures

![IceCube · Source correlations: reference objective figure](../../assets/gallery/icecube-source-correlation/target_sky_scan.png)

*Reference figure from the publication cited below.*

## Publications

- **Correlating High-energy IceCube Neutrinos with 5BZCAT Blazars and RFC Sources** (2023) · [DOI:10.3847/2041-8213/acf711](https://doi.org/10.3847/2041-8213/acf711) · [arXiv:2309.03115](https://arxiv.org/abs/2309.03115)

[Back to model gallery](../index.md)
