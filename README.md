<h1 align="center">CLoSe-WAM: Closed-Loop Self-Correction<br>for World-Action Driving Models</h1>

<p align="center">
  Fengcheng Yu<sup>1</sup>&nbsp;&nbsp;
  Dhruv Parikh<sup>1</sup>&nbsp;&nbsp;
  Thang Vu<sup>2</sup>&nbsp;&nbsp;
  Maulik Bhatt<sup>2</sup>&nbsp;&nbsp;
  Yu Zeng<sup>3</sup>&nbsp;&nbsp;
  Junjie Ye<sup>1</sup>
  <br>
  Igor Vasiljevic<sup>3</sup>&nbsp;&nbsp;
  Rowan Thomas McAllister<sup>3</sup>&nbsp;&nbsp;
  Charles C Ochoa<sup>3</sup>&nbsp;&nbsp;
  Yue Wang<sup>1&dagger;</sup>&nbsp;&nbsp;
  Vitor Campagnolo Guizilini<sup>3&dagger;</sup>
</p>

<p align="center">
  <sup>1</sup>University of Southern California&nbsp;&nbsp;&nbsp;<sup>2</sup>Woven by Toyota&nbsp;&nbsp;&nbsp;<sup>3</sup>Toyota Research Institute
  <br>
  <sup>&dagger;</sup>Equal advising
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2612.05381"><img src="https://img.shields.io/badge/arXiv-2612.05381-b31b1b?style=for-the-badge&logo=arxiv&logoColor=white" alt="arXiv"></a>
  <a href="https://arxiv.org/pdf/2612.05381"><img src="https://img.shields.io/badge/Paper-PDF-2f6db5?style=for-the-badge" alt="Paper PDF"></a>
  <a href="https://ffengc.github.io/CLoSe-WAM/"><img src="https://img.shields.io/badge/Project-Page-2e8b57?style=for-the-badge" alt="Project Page"></a>
</p>

<p align="center">
  <img src="assets/teaser.png" width="100%" alt="CLoSe-WAM teaser">
</p>

## Abstract

Driving world-action models (WAMs) jointly generate future video and vehicle trajectories. A WAM trained on human driving logs sees the outcomes of the driver's actions but receives no feedback on its own plans. We introduce **CLoSe-WAM**, which uses closed-loop self-correction to improve both the plans it generates and how closely the vehicle follows them. During training, the WAM drives in scenes reconstructed from real logs until a privileged teacher takes over. This slow loop trains the WAM on both the teacher's recovery trajectory and the video rendered along it. In a second round, we train on counterfactual pairs of drives through the same scene. For example, the teacher demonstrates how to respond both when a lead vehicle brakes and when it keeps moving. At deployment, the fast loop compares requested turns with measured heading changes and increases the lateral displacement of the next plan when the vehicle consistently turns less than requested. This calibration requires neither retraining nor a controller model. On the NavSafe closed-loop benchmark, our 16B model achieves a mean driving score of 75.8 across three evaluation seeds, setting a new state of the art for both world-action models and end-to-end planners.

## Overview

<p align="center">
  <img src="assets/overview.png" width="100%" alt="CLoSe-WAM overview">
</p>

CLoSe-WAM uses driving feedback during training (slow loop) and at deployment (fast loop). In the slow loop, the WAM drives in scenes reconstructed from real driving logs until a privileged teacher takes over and demonstrates a recovery. In a second round, changing the behavior of one vehicle creates an event scene and its twin. Every sample supervises both the plan and the future video. At deployment, the fast loop compares the turns requested and completed in previous intervals and rescales the lateral coordinates of the next plan, without retraining.

## Closed-Loop Driving on NavSafe

Driving score (DS) on the 280 closed-loop scenarios of NavSafe v0.1.0. CLoSe-WAM is averaged over three seeds; the base WAMs use a single seed.

| Model size | Base WAM | CLoSe-WAM | Gain |
|:---:|:---:|:---:|:---:|
| 4B | 43.67 | 70.99 | +27.3 |
| 16B | 50.05 | **75.78** | +25.7 |

The videos below show the base WAM and CLoSe-WAM (both 16B) driving the same NavSafe scenario from the same start, seen from the front camera. They play at 2&times; speed, and the left panel freezes where the drive of the base WAM ends.

<p align="center">
  <img src="assets/navsafe_918b6721.gif" width="100%" alt="Base WAM and CLoSe-WAM in NavSafe scenario 918b6721bcf75d38">
</p>

Left turn at an intersection (scenario `918b6721bcf75d38`). The base WAM leaves the drivable area after 6.4 s. CLoSe-WAM completes the turn and reaches the goal.

<p align="center">
  <img src="assets/navsafe_a67c6744.gif" width="100%" alt="Base WAM and CLoSe-WAM in NavSafe scenario a67c6744e6c45edb">
</p>

Left turn at an intersection (scenario `a67c6744e6c45edb`). The base WAM leaves the drivable area after 6.8 s. CLoSe-WAM completes the turn and reaches the goal.

<p align="center">
  <img src="assets/navsafe_8d4c7214.gif" width="100%" alt="Base WAM and CLoSe-WAM in NavSafe scenario 8d4c7214942e5619">
</p>

Left turn at a signalized intersection (scenario `8d4c7214942e5619`). The base WAM leaves the drivable area after 7.3 s. CLoSe-WAM completes the turn and reaches the goal.

## Recovery After a Lateral Push

We apply the same lateral push to the base WAM and to the WAM trained on closed-loop recovery demonstrations (4B, first round of the slow loop) in held-out scenes: the plans are shifted sideways for two seconds, and then the model drives on by itself. Over 70 pushes in 35 scenes, the median share of the offset that remains five seconds after the push is 89% for the base WAM and 13% for the trained WAM. The videos play at real speed.

<p align="center">
  <img src="assets/push_b4562aba.gif" width="100%" alt="Response of the base WAM and of the trained WAM to the same lateral push, scene b4562aba52225c9d">
</p>

Scene `b4562aba52225c9d`, pushed to the right. Five seconds after the push, the base WAM is 5.4 m from the logged path, and the trained WAM is back within 0.1 m.

<p align="center">
  <img src="assets/push_d4186894.gif" width="100%" alt="Response of the base WAM and of the trained WAM to the same lateral push, scene d41868944ac85996">
</p>

Scene `d41868944ac85996`, pushed to the left. Five seconds after the push, the base WAM is 2.0 m from the logged path, and the trained WAM is back within 0.2 m.

## Citation

If you find our work useful for your research, please consider citing us:

```bibtex
@article{yu2026closewam,
  title   = {CLoSe-WAM: Closed-Loop Self-Correction for World-Action Driving Models},
  author  = {Yu, Fengcheng and Parikh, Dhruv and Vu, Thang and Bhatt, Maulik and Zeng, Yu and Ye, Junjie and Vasiljevic, Igor and McAllister, Rowan Thomas and Ochoa, Charles C and Wang, Yue and Guizilini, Vitor Campagnolo},
  journal = {arXiv preprint arXiv:2612.05381},
  year    = {2026}
}
```
