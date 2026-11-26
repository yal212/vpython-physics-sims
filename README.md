# Physics simulations in VPython

**物理現象的程式設計與模擬** · coursework from Taipei Municipal Chien Kuo High School

28 physics simulations written in [VPython](https://vpython.org/) for the elective *Programming & Simulation of
Physical Phenomena* (Spring 2025), from projectiles and orbits to collisions and waves. They are built on the
course's templates.

### ▶ [Run eight of them in your browser](https://yal212.github.io/vpython-physics-sims/) (nothing to install)

<table>
<tr>
<td align="center" width="25%"><a href="https://yal212.github.io/vpython-physics-sims/run.html?sim=basketball-shot"><img src="docs/assets/gif/basketball-shot.gif" alt="Basketball shot sweep" width="100%"></a><br><sub>Basketball shot sweep (4× speed)</sub></td>
<td align="center" width="25%"><a href="https://yal212.github.io/vpython-physics-sims/run.html?sim=orbit-foci"><img src="docs/assets/gif/orbit-foci.gif" alt="Elliptical orbit and its two foci" width="100%"></a><br><sub>Orbit and its two foci (1.5×)</sub></td>
<td align="center" width="25%"><a href="https://yal212.github.io/vpython-physics-sims/run.html?sim=stacked-ball-drop"><img src="docs/assets/gif/stacked-ball-drop.gif" alt="Three stacked balls dropped together" width="100%"></a><br><sub>Stacked ball drop, energy split</sub></td>
<td align="center" width="25%"><a href="https://yal212.github.io/vpython-physics-sims/run.html?sim=gas-box-2d"><img src="docs/assets/gif/gas-box-2d.gif" alt="Twelve balls colliding in a box" width="100%"></a><br><sub>Twelve balls in a box</sub></td>
</tr>
<tr>
<td align="center"><a href="https://yal212.github.io/vpython-physics-sims/run.html?sim=pendulum-wave"><img src="docs/assets/gif/pendulum-wave.gif" alt="Pendulum wave" width="60%"></a><br><sub>Pendulum wave (4×)</sub></td>
<td align="center"><a href="https://yal212.github.io/vpython-physics-sims/run.html?sim=standing-wave-two-media"><img src="docs/assets/gif/standing-wave-two-media.gif" alt="Standing wave across two media" width="100%"></a><br><sub>Standing wave across two media (2×)</sub></td>
<td align="center"><a href="https://yal212.github.io/vpython-physics-sims/run.html?sim=slinky-drop"><img src="docs/assets/gif/slinky-drop.gif" alt="Dropping a slinky" width="100%"></a><br><sub>Slinky drop (release slowed 4×)</sub></td>
<td align="center"><a href="https://yal212.github.io/vpython-physics-sims/run.html?sim=catenary"><img src="docs/assets/gif/catenary.gif" alt="Hanging chain and its force triangle" width="100%"></a><br><sub>Hanging chain and force triangle</sub></td>
</tr>
</table>

## About this coursework

- **Course:** 物理現象的程式設計與模擬, an elective at Taipei Municipal Chien Kuo High School, April–June 2025.
- **What is here:** 12 classwork and 16 homework scripts, one folder per course topic.
- **How they were written:** every script starts from the course instructor's templates and
  [lecture notes](https://hackmd.io/@h7CvUqnESC2MeiPzrsZQPg/HyMH--ovS). The homework applies those templates to
  new set-ups and adds the measurements and graphs listed below.

### Topics covered

| Folder | Topic | Highlights |
| --- | --- | --- |
| `week1-kinematics` | Kinematics | x–t, v–t, a–t graphs; finding turning points |
| `week2-projectiles` | Projectiles and air drag | numerical vs analytic drag solution; launch-angle sweeps |
| `week3-oscillations` | Springs and pendulums | energy graphs for SHM; conical pendulum period vs theory |
| `week4-gravitation` | Gravitation and orbits | Kepler's second and third laws; both foci of an ellipse |
| `week5-collisions` | Collisions and many-body systems | elastic collisions; a 2-D box of colliding balls |
| `week6-waves` | Waves | transverse waves on a spring chain; pendulum wave |
| `week7-standing-waves` | Standing waves and more | standing waves across two media; catenary; slinky drop |

### Methods practised

- **Newton's second law as a loop.** Each step computes the net force, then `a = F/m`, then updates velocity and
  position by a small `dt`. Most scripts update velocity first (the Euler–Cromer method); the earliest ones update
  position first.
- **Springs as a modelling tool.** Ropes, rods, chains and ball-to-ball contact are all built from stiff Hooke's-law
  springs.
- **Checking the physics.** Energy is split into kinetic, gravitational and spring parts and plotted, and results
  are compared with theory: pendulum periods, Kepler's laws, the analytic drag solution.

## Run on your computer

The scripts need desktop VPython 7, which opens each simulation in a browser tab.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python week4-gravitation/hw_20250508_4-1.py
```

- 每支程式啟動後會**自動開啟瀏覽器分頁**顯示 3-D 模擬畫面與即時圖表。
  Each script opens a **browser tab** with the 3-D animation and live graphs.
- 大多數程式是**無限迴圈即時模擬**，按 `Ctrl-C` 或關閉分頁即可停止。
  Most run in an **endless real-time loop**; stop with `Ctrl-C` or by closing the tab.
- VPython 需要瀏覽器連線才會開始跑迴圈，因此無法在純無頭 (headless) 環境執行。
  VPython waits for a browser to connect, so it cannot run truly headless.

## Naming convention / 檔名規則

| 樣式 / Pattern | 意義 / Meaning |
| --- | --- |
| `N-M_cw.py` | 第 N 週課堂練習第 M 題: classwork for topic *N*, exercise *M*. |
| `hw_YYYYMMDD_T.py` | 作業: homework, dated `YYYYMMDD`, topic number *T*. |

▶ marks the scripts that also run in the browser.

## File guide / 檔案說明

### Week 1: 運動學 / Kinematics
| File | 主題 / Topic | Description |
| --- | --- | --- |
| [`hw_20250000_1-1.py`](week1-kinematics/hw_20250000_1-1.py) | 一維變速運動 | 1-D motion with a step change in acceleration; plots x–t, v–t, a–t and reports the turning point. |
| [`hw_20250000_1-2.py`](week1-kinematics/hw_20250000_1-2.py) | 二維運動與向量 | 2-D motion drawing velocity/acceleration arrows along the path; reports the x-turning point. |

### Week 2: 拋體與空氣阻力 / Projectile & air resistance
| File | 主題 / Topic | Description |
| --- | --- | --- |
| [`2-1_cw.py`](week2-projectiles/2-1_cw.py) | 彈跳球 ± 阻力 | Two projectiles, one with linear air drag and one without, bouncing off the floor. |
| [`2-2_cw.py`](week2-projectiles/2-2_cw.py) | 射程/飛行時間 vs 角度 | Sweeps launch angle θ and plots range *R* and flight time *T* vs θ. |
| [`hw_20250403_2-1.py`](week2-projectiles/hw_20250403_2-1.py) | 阻力拋體：數值 vs 解析 | Projectile with linear drag; compares Euler integration against the analytic solution. |
| [`hw_20250407_2-2.py`](week2-projectiles/hw_20250407_2-2.py) [▶](https://yal212.github.io/vpython-physics-sims/run.html?sim=basketball-shot) | 投籃模擬 | Basketball shot; sweeps the release angle and detects when the ball passes through the hoop. |

### Week 3: 彈簧與單擺 / Springs & pendulums (SHM)
| File | 主題 / Topic | Description |
| --- | --- | --- |
| [`3-1_cw.py`](week3-oscillations/3-1_cw.py) | 垂直彈簧 SHM + 能量 | Vertical spring oscillation with force arrows and a K/Uₛ/U_g/total energy graph. |
| [`3-2_cw.py`](week3-oscillations/3-2_cw.py) | 圓錐擺 + 阻尼 | Conical pendulum with a damper; prints simulated vs theoretical period. |
| [`hw_20250417_3-1-1.py`](week3-oscillations/hw_20250417_3-1-1.py) | 雙質點彈簧系統 (v₀ 其一) | Two masses joined by a spring; tracks centre of mass and energy. Ball 1 given initial v. |
| [`hw_20250424_3-1-2.py`](week3-oscillations/hw_20250424_3-1-2.py) | 雙質點彈簧系統 (相向 v₀) | Same system with the two masses given opposite initial velocities. |
| [`hw_20250424_3-1-3.py`](week3-oscillations/hw_20250424_3-1-3.py) | 雙質點彈簧系統 + 重力 | Same system under gravity with 2-D initial velocities. |
| [`hw_20250424_3-2.py`](week3-oscillations/hw_20250424_3-2.py) | 串聯彈簧雙擺 | Two spring-coupled masses tethered to a centre point; per-ball and total energy. |

### Week 4: 萬有引力與軌道 / Gravitation & orbits
| File | 主題 / Topic | Description |
| --- | --- | --- |
| [`4-1_cw.py`](week4-gravitation/4-1_cw.py) | 軌道能量 | Satellite orbit; plots total E, kinetic K, and gravitational U_g vs time. |
| [`4-2_cw.py`](week4-gravitation/4-2_cw.py) | 克卜勒第二定律 | Kepler's 2nd law: equal areas swept in equal times. |
| [`hw_20250508_4-1.py`](week4-gravitation/hw_20250508_4-1.py) [▶](https://yal212.github.io/vpython-physics-sims/run.html?sim=orbit-foci) | 橢圓雙焦點 | Finds both foci of the orbit and shows PF₁ + PF₂ stays constant. |
| [`hw_20250508_4-2.py`](week4-gravitation/hw_20250508_4-2.py) | 克卜勒第三定律 | Increases speed each lap and prints K = a³ / T² for each orbit. |

### Week 5: 碰撞與多體系統 / Collisions & many-body
| File | 主題 / Topic | Description |
| --- | --- | --- |
| [`5-1_cw.py`](week5-collisions/5-1_cw.py) | 一維彈簧鏈能量 | 1-D chain of spring-coupled balls; kinetic vs spring potential energy. |
| [`5-2_cw.py`](week5-collisions/5-2_cw.py) | 一維彈性碰撞 | 1-D elastic collisions between five balls using the collision formula. |
| [`hw_20250516_5-1.py`](week5-collisions/hw_20250516_5-1.py) [▶](https://yal212.github.io/vpython-physics-sims/run.html?sim=stacked-ball-drop) | 三球堆疊彈跳 | Three balls of different mass/size bouncing and stacking under gravity, with energy plot. |
| [`hw_20250516_5-2.py`](week5-collisions/hw_20250516_5-2.py) [▶](https://yal212.github.io/vpython-physics-sims/run.html?sim=gas-box-2d) | 二維氣體箱 | 12 balls bouncing inside a 2-D box (elastic ball–ball and wall collisions); kinetic energy. |

### Week 6: 波動 / Waves
| File | 主題 / Topic | Description |
| --- | --- | --- |
| [`6-2-1_cw.py`](week6-waves/6-2-1_cw.py) | 橫波 (ω = 2π·3) | Transverse spring wave driven at one end. |
| [`6-2-2_cw.py`](week6-waves/6-2-2_cw.py) | 橫波 (ω = 2π·4) | Same setup at a higher driving frequency. |
| [`hw_20250526_6-1.py`](week6-waves/hw_20250526_6-1.py) [▶](https://yal212.github.io/vpython-physics-sims/run.html?sim=pendulum-wave) | 擺波 | Pendulum wave of 12 pendulums with tuned lengths/periods and a timer. |
| [`hw_20250526_6-2.py`](week6-waves/hw_20250526_6-2.py) | 重→輕介質波 | Wave crossing a boundary from a heavy to a light medium (reflection/transmission). |

### Week 7: 駐波與其他 / Standing waves & more
| File | 主題 / Topic | Description |
| --- | --- | --- |
| [`7-1_cw.py`](week7-standing-waves/7-1_cw.py) | 繩上駐波 | Standing wave on a damped rope with a forced end; plots Σ(displacement²). |
| [`7-2_cw.py`](week7-standing-waves/7-2_cw.py) [▶](https://yal212.github.io/vpython-physics-sims/run.html?sim=catenary) | 懸鏈線 + 力三角形 | Catenary formed by a hanging spring chain, with a force-triangle equilibrium check. |
| [`hw_20250619_7-1.py`](week7-standing-waves/hw_20250619_7-1.py) [▶](https://yal212.github.io/vpython-physics-sims/run.html?sim=standing-wave-two-media) | 雙介質駐波 | Standing wave across two media of different mass density. |
| [`hw_20250619_7-2.py`](week7-standing-waves/hw_20250619_7-2.py) [▶](https://yal212.github.io/vpython-physics-sims/run.html?sim=slinky-drop) | 彈簧落下 (slinky drop) | Falling slinky; compares free-end velocity against centre-of-mass velocity. |

## How the browser demos work

- `docs/` is published with GitHub Pages. `docs/index.html` lists the demos and `docs/run.html?sim=<name>` runs one.
- `docs/lib/glowscript-3.2/` bundles the [Web VPython (GlowScript)](https://github.com/vpython/glowscript) 3.2
  runtime, pinned to one upstream commit (see its `VERSION.txt`). The runner compiles the Python file in the
  browser, so the code you can read is exactly the code that runs.
- Each file in [`docs/sims/`](docs/sims/) is a copy of a course script with a header naming the original. Four run
  unchanged. Four needed a small browser-only edit (a string-formatting call, a line break, a closing loop, a
  print rate), described in the file's header and on its demo page.
- The GIFs above were recorded from the browser versions. Speed changes are noted under each one.

## Credits

- Course templates and lecture notes: the course instructor of 物理現象的程式設計與模擬, Chien Kuo High School
  ([HackMD notes](https://hackmd.io/@h7CvUqnESC2MeiPzrsZQPg/HyMH--ovS)).
- [GlowScript / Web VPython](https://www.glowscript.org/) by David Scherer and Bruce Sherwood (MIT licence), which
  uses RapydScript-NG. Its licence is in [`docs/lib/glowscript-3.2/LICENSE.txt`](docs/lib/glowscript-3.2/LICENSE.txt).
- The browser demo pages and this README were prepared with AI assistance.

## History

Written April–June 2025 for the course, uploaded to GitHub in June 2026, and reorganised with browser demos in
November 2026.

## License

[MIT](LICENSE) for the scripts in this repository; bundled third-party files keep their own licences.
