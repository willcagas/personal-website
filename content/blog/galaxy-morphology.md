---
title: "Specializing Qwen for Galaxy Morphology"
date: "2026-12"
slug: "galaxy-morphology"
summary: "Post-training Qwen3.5-4B to recognize galaxy shapes."
---

## The task

The Vera C. Rubin Observatory will photograph about [20 billion galaxies](https://rubinobservatory.org/for-scientists/rubin-101/key-numbers) over the next 10 years. A galaxy’s history is written in its shape, and frontier models still struggle to tell those shapes apart.

Classifying galaxies should be simple, right? The thing is, we only see a 2D projection of a 3D object, and galaxy shapes can get much more specific than the usual elliptical, lenticular, spiral, and irregular labels. For example, a cigar-shaped elliptical and a disk seen edge-on can both look like a thin streak of light. Even astronomers don’t always agree on how to classify some galaxies!

I wanted to see how well frontier models performed on these tasks and if I could post-train Qwen3.5-4B to do even better. I used AstroSight’s eight-class [Galaxy Zoo 2 dataset](https://huggingface.co/datasets/kk1999ddk/galaxy-morphology-classification) with labels coming from volunteer classifications. For each photo, I gave the models the same eight choices and scored their first pick against the catalog label.

<figure class="blog-figure galaxy-figure galaxy-pairs" id="galaxy-shape-pairs">
<fieldset class="galaxy-controls"><legend class="galaxy-visually-hidden">Compare galaxy shapes</legend>
<span class="galaxy-control-title" aria-hidden="true">Compare shapes</span>
<div class="galaxy-options">
<label><input type="radio" name="shape-comparison" value="spirals" checked><span>Spirals</span></label>
<label><input type="radio" name="shape-comparison" value="profiles"><span>Narrow profiles</span></label>
<label><input type="radio" name="shape-comparison" value="ellipticals"><span>Ellipticals</span></label>
</div></fieldset>
<div class="galaxy-pair" data-pair="spirals">
<div class="galaxy-pair-photos">
<div class="galaxy-specimen"><img src="/assets/blog/galaxy-morphology/barred.jpg" alt="Barred spiral photographed by the Sloan Digital Sky Survey" width="224" height="224" loading="lazy"><span>Barred spiral</span></div>
<div class="galaxy-specimen"><img src="/assets/blog/galaxy-morphology/unbarred.jpg" alt="Unbarred spiral photographed by the Sloan Digital Sky Survey" width="224" height="224" loading="lazy"><span>Unbarred spiral</span></div>
</div>
<div class="galaxy-observation">In the barred spiral, the arms start at opposite ends of the bar that runs through its center.</div>
</div>
<div class="galaxy-pair" data-pair="profiles">
<div class="galaxy-pair-photos">
<div class="galaxy-specimen"><img src="/assets/blog/galaxy-morphology/cigar.jpg" alt="Cigar-shaped elliptical photographed by the Sloan Digital Sky Survey" width="224" height="224" loading="lazy"><span>Cigar-shaped elliptical</span></div>
<div class="galaxy-specimen"><img src="/assets/blog/galaxy-morphology/edge-on.jpg" alt="Edge-on disk photographed by the Sloan Digital Sky Survey" width="224" height="224" loading="lazy"><span>Edge-on disk</span></div>
</div>
<div class="galaxy-observation">Both galaxies look narrow from this angle. The thin disk is visible on either side of the edge-on galaxy’s bright center.</div>
</div>
<div class="galaxy-pair" data-pair="ellipticals">
<div class="galaxy-pair-photos">
<div class="galaxy-specimen"><img src="/assets/blog/galaxy-morphology/round.jpg" alt="Round elliptical photographed by the Sloan Digital Sky Survey" width="224" height="224" loading="lazy"><span>Round elliptical</span></div>
<div class="galaxy-specimen"><img src="/assets/blog/galaxy-morphology/in-between.jpg" alt="In-between elliptical photographed by the Sloan Digital Sky Survey" width="224" height="224" loading="lazy"><span>In-between elliptical</span></div>
</div>
<div class="galaxy-observation">Both have smooth outlines. The round elliptical is nearly circular, while the in-between elliptical stretches farther along one axis.</div>
</div>
<figcaption><strong>Figure 1.</strong> Three pairs from the evaluation, shown as the original 224 × 224 Sloan Digital Sky Survey images.</figcaption>
</figure>

## Training

I used [Trajectory’s decision training (RLCD)](https://docs.trajectory.ai/guides/decision-training) to fine-tune Qwen. For each photo, the Brier loss scored the probabilities Qwen assigned to all eight galaxy shapes.

$$
\mathcal{L}_{\mathrm{Brier}} = \frac{1}{2} \sum_{i=1}^{8} (p_i - y_i)^2
$$

Here, $p_i$ is Qwen’s probability for shape $i$. For a photo labeled “barred spiral,” the target $y_i$ is 1 for barred spiral and 0 for the other seven shapes. If Qwen shifts probability from elliptical to barred spiral, the loss goes down even if elliptical is still its first choice. That improvement would be invisible if I only tracked accuracy.

My first pilot still trailed Astra and Opus. To see what Qwen could already pick up from the photos, I kept its vision encoder frozen and trained a small classifier on the features it produced. That classifier got 177 of 256 galaxies right on a separate development set. The encoder already captured useful differences between shapes, which gave me a reason to try training Qwen again.

I went back to base Qwen and trained a LoRA adapter on 8,000 different photos from AstroSight’s 44,352-image training split. That worked out to **250 updates of 32 images**, with a peak learning rate of 6 × 10⁻⁵. The [three runs that produced this checkpoint](https://github.com/willcagas/galaxy-morphology/blob/0e4fc6c9ee70c8ed79fbca10c9f4337ab007678c/experiments/eval-320/cost-audit/summary.json) took about six hours in total and cost **&#36;13.10** including runtime. The pilots and evaluations cost extra.

I kept training to see whether more photos would help. At 12,000 images, Qwen got 206 of the 320 test galaxies right, down from 216. I went as far as 13,344 training images. The 8,000-image checkpoint still had the best score of the ones I tested.

## Evaluation

I chose the 8,000-image checkpoint before drawing any of the 320 test galaxies. I drew them from AstroSight’s 11,088-image test split without looking at their labels and left out the 256 photos I’d already used to check progress. My [original test plan](https://github.com/willcagas/galaxy-morphology/blob/0e4fc6c9ee70c8ed79fbca10c9f4337ab007678c/experiments/eval-320/protocol.md) called for comparisons with Astra and Opus. I ran [Gemini, base Qwen and Jev](https://github.com/willcagas/galaxy-morphology/blob/0e4fc6c9ee70c8ed79fbca10c9f4337ab007678c/experiments/eval-320/numbers-for-the-post.md) afterward. Jev needed a 28-pixel black border around each photo.

I also checked whether Qwen had seen any of the test galaxies during training. The training and test sets shared no catalog IDs, but when I [compared their positions on the sky](https://github.com/willcagas/galaxy-morphology/blob/0e4fc6c9ee70c8ed79fbca10c9f4337ab007678c/experiments/eval-320/sky-overlap/README.md), I found two photos centered on different parts of the same interacting system. To see how much nearby objects affected the result, I dropped all nine test galaxies within three arcminutes of a training target. Qwen got 209 of the remaining 311 right, Gemini got 166, and the overall ranking stayed the same.

## Results

On the same 320 photos, Qwen went from identifying 91 galaxies before training to 216 afterward (28.4% to 67.5%). I ran Qwen with reasoning off both times. GPT-6 Astra, Claude Opus 5.5 and Gemini 4 Carbon got the same photos and choices at medium reasoning. Gemini came closest at 170 correct. AstroSight, the specialist trained for this task, still led at 268.

<figure class="blog-figure galaxy-figure galaxy-results" id="galaxy-model-results" data-grow>
<table class="galaxy-scores" aria-label="Top-1 accuracy on 320 held-out galaxies"><thead><tr><th scope="col">Model</th><th scope="col">Top-1 accuracy</th><th scope="col">Correct / 320</th></tr></thead><tbody>
<tr><th scope="row">AstroSight 38B</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i data-bar style="width:83.75%"></i></span><span>83.8%</span></div></td><td>268</td></tr>
<tr class="galaxy-winner"><th scope="row">Qwen3.5-4B · trained</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i data-bar style="width:67.5%"></i></span><span>67.5%</span></div></td><td>216</td></tr>
<tr><th scope="row">Gemini 4 Carbon</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i data-bar style="width:53.125%"></i></span><span>53.1%</span></div></td><td>170</td></tr>
<tr><th scope="row">Claude Opus 5.5</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i data-bar style="width:47.8125%"></i></span><span>47.8%</span></div></td><td>153</td></tr>
<tr><th scope="row">GPT-6 Astra</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i data-bar style="width:41.875%"></i></span><span>41.9%</span></div></td><td>134</td></tr>
<tr><th scope="row">Jev 1.14</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i data-bar style="width:33.75%"></i></span><span>33.8%</span></div></td><td>108</td></tr>
<tr><th scope="row">Qwen3.5-4B · base</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i data-bar style="width:28.4375%"></i></span><span>28.4%</span></div></td><td>91</td></tr>
</tbody></table>
<figcaption><strong>Figure 2.</strong> One prediction per galaxy. Bars show the percentage of all 320 images each model labeled correctly. AstroSight’s score comes from its authors’ predictions for these same galaxies.</figcaption>
</figure>

To see where Qwen’s lead over Gemini came from, I went through [their predictions](https://github.com/willcagas/galaxy-morphology/blob/0e4fc6c9ee70c8ed79fbca10c9f4337ab007678c/experiments/eval-320/predictions-320.json) in pairs. Qwen got 74 right that Gemini missed, and Gemini got 28 right that Qwen missed. That leaves Qwen ahead by 46 galaxies, or **14.4 percentage points** (paired 95% confidence interval of 8.4 to 20.3 points).

### Which shapes changed?

Spirals accounted for 57 of the 125 extra correct answers. Before training, Qwen missed all 47 barred spirals. After training, it picked out **30 of 47**. Gemini and Astra each got 11, the best of the frontier models on that shape. On the 43 unbarred spirals, Qwen went from getting just one right to getting 28.

The frontier models still had an edge on some shapes. All three recognized at least 22 of the 40 in-between ellipticals, compared with 19 for trained Qwen. Astra also picked out 33 of the 37 edge-on disks, three more than Qwen.

<details class="galaxy-shape-scores"><summary>Compare Qwen before and after training on all eight shapes</summary>
<table class="galaxy-scores" aria-label="Qwen accuracy within each galaxy shape"><thead><tr><th scope="col">Shape</th><th scope="col">Before</th><th scope="col">After</th></tr></thead><tbody>
<tr><th scope="row">Round elliptical</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:50.94340%"></i></span><span>27/53</span></div></td><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:86.79245%"></i></span><span>46/53</span></div></td></tr>
<tr><th scope="row">In-between elliptical</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:35.00000%"></i></span><span>14/40</span></div></td><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:47.50000%"></i></span><span>19/40</span></div></td></tr>
<tr><th scope="row">Cigar-shaped elliptical</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:17.54386%"></i></span><span>10/57</span></div></td><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:77.19298%"></i></span><span>44/57</span></div></td></tr>
<tr><th scope="row">Edge-on disk</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:75.67568%"></i></span><span>28/37</span></div></td><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:81.08108%"></i></span><span>30/37</span></div></td></tr>
<tr><th scope="row">Barred spiral</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:0.00000%"></i></span><span>0/47</span></div></td><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:63.82979%"></i></span><span>30/47</span></div></td></tr>
<tr><th scope="row">Unbarred spiral</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:2.32558%"></i></span><span>1/43</span></div></td><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:65.11628%"></i></span><span>28/43</span></div></td></tr>
<tr><th scope="row">Irregular</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:14.28571%"></i></span><span>5/35</span></div></td><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:37.14286%"></i></span><span>13/35</span></div></td></tr>
<tr><th scope="row">Merger</th><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:75.00000%"></i></span><span>6/8</span></div></td><td><div class="galaxy-score-cell"><span class="galaxy-score-track" aria-hidden="true"><i style="width:75.00000%"></i></span><span>6/8</span></div></td></tr>
</tbody></table>
</details>

Take the barred spiral below. Before training, Qwen split about two thirds of its probability evenly between two kinds of elliptical. It gave barred spiral just 0.8%. Switch to the trained model and you can see its first choice change to barred spiral at 79.2%.

<figure class="blog-figure galaxy-figure galaxy-decision" id="galaxy-probabilities">
<fieldset class="galaxy-controls"><legend class="galaxy-visually-hidden">Qwen training state</legend>
<span class="galaxy-control-title" aria-hidden="true">Qwen’s probabilities</span>
<div class="galaxy-options">
<label><input type="radio" name="qwen-checkpoint" value="before"><span>Before training</span></label>
<label><input type="radio" name="qwen-checkpoint" value="after" checked><span>After training</span></label>
</div></fieldset>
<div class="galaxy-decision-body">
<div class="galaxy-example">
<img src="/assets/blog/galaxy-morphology/probability-example.jpg" alt="The galaxy classified by Qwen, with a bright elongated core and faint arms" width="224" height="224" loading="lazy">
<div><span class="galaxy-source-label">Galaxy Zoo label</span><strong>Barred spiral</strong></div></div>
<ul class="galaxy-distribution" aria-label="Predicted probability for each galaxy shape">
<li style="--before: 8.3%; --after: 0.5%"><span>Round elliptical</span><span class="galaxy-track" aria-hidden="true"><i></i></span><span class="galaxy-number"><span class="galaxy-before">8.3%</span><span class="galaxy-after">0.5%</span></span></li>
<li style="--before: 32.9%; --after: 1.6%"><span>In-between elliptical</span><span class="galaxy-track" aria-hidden="true"><i></i></span><span class="galaxy-number"><span class="galaxy-before">32.9%</span><span class="galaxy-after">1.6%</span></span></li>
<li style="--before: 32.9%; --after: 1.1%"><span>Cigar-shaped elliptical</span><span class="galaxy-track" aria-hidden="true"><i></i></span><span class="galaxy-number"><span class="galaxy-before">32.9%</span><span class="galaxy-after">1.1%</span></span></li>
<li style="--before: 22.6%; --after: 2.1%"><span>Edge-on disk</span><span class="galaxy-track" aria-hidden="true"><i></i></span><span class="galaxy-number"><span class="galaxy-before">22.6%</span><span class="galaxy-after">2.1%</span></span></li>
<li class="galaxy-correct" style="--before: 0.8%; --after: 79.2%"><span>Barred spiral</span><span class="galaxy-track" aria-hidden="true"><i></i></span><span class="galaxy-number"><span class="galaxy-before">0.8%</span><span class="galaxy-after">79.2%</span></span></li>
<li style="--before: 0.2%; --after: 10.7%"><span>Unbarred spiral</span><span class="galaxy-track" aria-hidden="true"><i></i></span><span class="galaxy-number"><span class="galaxy-before">0.2%</span><span class="galaxy-after">10.7%</span></span></li>
<li style="--before: 1.9%; --after: 4.5%"><span>Irregular</span><span class="galaxy-track" aria-hidden="true"><i></i></span><span class="galaxy-number"><span class="galaxy-before">1.9%</span><span class="galaxy-after">4.5%</span></span></li>
<li style="--before: 0.5%; --after: 0.3%"><span>Merger</span><span class="galaxy-track" aria-hidden="true"><i></i></span><span class="galaxy-number"><span class="galaxy-before">0.5%</span><span class="galaxy-after">0.3%</span></span></li>
</ul></div>
<figcaption><strong>Figure 3.</strong> For this galaxy, Gemini chose irregular. Opus and Astra chose unbarred spiral. Switch between Qwen’s two predictions to see where its probability moved.</figcaption>
</figure>

## Galaxy Field Test

What would you pick for the galaxy below? Choose a shape to see how your answer compares with the Galaxy Zoo label and the models’ guesses.

<link rel="stylesheet" href="/assets/blog/galaxy-morphology/quiz-preview.css">
<div class="galaxy-quiz">
<img src="/assets/blog/galaxy-morphology/quiz-preview.jpg" alt="A telescope image with a bright yellow center and a second bright spot toward the lower right." width="224" height="224" loading="lazy">
<div class="galaxy-quiz-panel">
<fieldset><legend>Which shape do you see?</legend>
<div class="galaxy-quiz-choices">
<label><input type="radio" name="galaxy-preview" value="Round elliptical"> Round elliptical</label>
<label><input type="radio" name="galaxy-preview" value="In-between elliptical"> In-between elliptical</label>
<label><input type="radio" name="galaxy-preview" value="Cigar-shaped elliptical"> Cigar-shaped elliptical</label>
<label><input type="radio" name="galaxy-preview" value="Edge-on disk"> Edge-on disk</label>
<label><input type="radio" name="galaxy-preview" value="Barred spiral"> Barred spiral</label>
<label><input type="radio" name="galaxy-preview" value="Unbarred spiral"> Unbarred spiral</label>
<label><input type="radio" name="galaxy-preview" value="Irregular"> Irregular</label>
<label><input type="radio" name="galaxy-preview" value="Merger"> Merger</label>
</div></fieldset>
<div class="galaxy-quiz-answer" aria-live="polite" hidden>
<strong class="galaxy-quiz-correct" hidden>You got it.</strong>
<p>Galaxy Zoo volunteers labeled this a merger. Trained Qwen, Gemini, Opus and Astra chose merger too. Base Qwen chose cigar-shaped elliptical.</p>
</div>
</div></div>

[Play the full 10-galaxy quiz →](https://galaxy-morphology.vercel.app/) · [Project code](https://github.com/willcagas/galaxy-morphology)
