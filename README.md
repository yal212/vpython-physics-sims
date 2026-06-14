# 物理現象的程式設計與模擬 / Physics Simulation with VPython

建國高中 多元選修課程 — **物理現象的程式設計與模擬**
(Affiliated multi-elective course at Chien Kuo High School: *Programming & Simulation of Physical Phenomena*).

This repository collects my classwork and homework for the course. Every script uses
[**VPython**](https://vpython.org/) to build an interactive 3-D physics simulation that runs
in the browser — bouncing balls, orbits, spring waves, standing waves, and more.

📒 **老師講義 / Teacher's lecture notes (HackMD):**
<https://hackmd.io/@h7CvUqnESC2MeiPzrsZQPg/HyMH--ovS>

---

## 環境與執行 / Setup & Run

These scripts target **VPython 7** (developed/tested on Python 3.9 + `vpython 7.6.5`).

```bash
# Option A — use the existing virtual env in the parent repo
../.venv/bin/python 3-1_cw.py

# Option B — fresh install
python3 -m venv .venv
source .venv/bin/activate
pip install vpython
python 3-1_cw.py
```

執行說明 / Notes:
- 每支程式啟動後會**自動開啟瀏覽器分頁**顯示 3-D 模擬畫面與即時圖表。
  Each script auto-opens a **browser tab** with the 3-D animation and live graphs.
- 大多數程式是**無限迴圈即時模擬**，按 `Ctrl-C` 或關閉分頁即可停止。
  Most are **infinite real-time loops**; stop with `Ctrl-C` or by closing the tab.
- VPython 需要瀏覽器連線才會開始跑迴圈，因此無法在純無頭 (headless) 環境執行。
  VPython blocks until a browser connects, so it cannot run truly headless.

---

## 檔名規則 / Naming convention

| 樣式 / Pattern        | 意義 / Meaning                                                        |
| --------------------- | --------------------------------------------------------------------- |
| `N-M_cw.py`           | 第 N 週課堂練習第 M 題 — classwork (課堂) for week *N*, exercise *M*.  |
| `hw_YYYYMMDD_T.py`    | 作業 — homework, dated `YYYYMMDD`, topic number *T*.                   |

---

## 檔案說明 / File guide

### Wk1 — 運動學 / Kinematics
| File | 主題 / Topic | Description |
| --- | --- | --- |
| `hw_20250000_1-1.py` | 一維變速運動 | 1-D motion with a step change in acceleration; plots x–t, v–t, a–t and reports the turning point. |
| `hw_20250000_1-2.py` | 二維運動與向量 | 2-D motion drawing velocity/acceleration arrows along the path; reports the x-turning point. |

### Wk2 — 拋體與空氣阻力 / Projectile & air resistance
| File | 主題 / Topic | Description |
| --- | --- | --- |
| `2-1_cw.py` | 彈跳球 ± 阻力 | Two projectiles, one with linear air drag and one without, bouncing off the floor. |
| `2-2_cw.py` | 射程/飛行時間 vs 角度 | Sweeps launch angle θ and plots range *R* and flight time *T* vs θ. |
| `hw_20250403_2-1.py` | 阻力拋體：數值 vs 解析 | Projectile with linear drag — compares Euler integration against the analytic solution. |
| `hw_20250407_2-2.py` | 投籃模擬 | Basketball shot; sweeps the release angle and detects when the ball passes through the hoop. |

### Wk3 — 彈簧與單擺 / Springs & pendulums (SHM)
| File | 主題 / Topic | Description |
| --- | --- | --- |
| `3-1_cw.py` | 垂直彈簧 SHM + 能量 | Vertical spring oscillation with force arrows and a K/Uₛ/U_g/total energy graph. |
| `3-2_cw.py` | 圓錐擺 + 阻尼 | Conical pendulum with a damper; prints simulated vs theoretical period. |
| `hw_20250417_3-1-1.py` | 雙質點彈簧系統 (v₀ 其一) | Two masses joined by a spring; tracks centre of mass and energy. Ball 1 given initial v. |
| `hw_20250424_3-1-2.py` | 雙質點彈簧系統 (相向 v₀) | Same system with the two masses given opposite initial velocities. |
| `hw_20250424_3-1-3.py` | 雙質點彈簧系統 + 重力 | Same system under gravity with 2-D initial velocities. |
| `hw_20250424_3-2.py` | 串聯彈簧雙擺 | Two spring-coupled masses tethered to a centre point; per-ball and total energy. |

### Wk4 — 萬有引力與軌道 / Gravitation & orbits
| File | 主題 / Topic | Description |
| --- | --- | --- |
| `4-1_cw.py` | 軌道能量 | Satellite orbit; plots total E, kinetic K, and gravitational U_g vs time. |
| `4-2_cw.py` | 克卜勒第二定律 | Kepler's 2nd law — equal areas swept in equal times. |
| `hw_20250508_4-1.py` | 橢圓雙焦點 | Finds both foci of the orbit and shows PF₁ + PF₂ stays constant. |
| `hw_20250508_4-2.py` | 克卜勒第三定律 | Increases speed each lap and prints K = a³ / T² for each orbit. |

### Wk5 — 碰撞與多體系統 / Collisions & many-body
| File | 主題 / Topic | Description |
| --- | --- | --- |
| `5-1_cw.py` | 一維彈簧鏈能量 | 1-D chain of spring-coupled balls; kinetic vs spring potential energy. |
| `5-2_cw.py` | 一維彈性碰撞 | 1-D elastic collisions between five balls using the collision formula. |
| `hw_20250516_5-1.py` | 三球堆疊彈跳 | Three balls of different mass/size bouncing and stacking under gravity, with energy plot. |
| `hw_20250516_5-2.py` | 二維氣體箱 | 12 balls bouncing inside a 2-D box (elastic ball–ball and wall collisions); kinetic energy. |

### Wk6 — 波動 / Waves
| File | 主題 / Topic | Description |
| --- | --- | --- |
| `6-2-1_cw.py` | 橫波 (ω = 2π·3) | Transverse spring wave driven at one end. |
| `6-2-2_cw.py` | 橫波 (ω = 2π·4) | Same setup at a higher driving frequency. |
| `hw_20250526_6-1.py` | 擺波 | Pendulum wave of 12 pendulums with tuned lengths/periods and a timer. |
| `hw_20250526_6-2.py` | 重→輕介質波 | Wave crossing a boundary from a heavy to a light medium (reflection/transmission). |

### Wk7 — 駐波與其他 / Standing waves & more
| File | 主題 / Topic | Description |
| --- | --- | --- |
| `7-1_cw.py` | 繩上駐波 | Standing wave on a damped rope with a forced end; plots Σ(displacement²). |
| `7-2_cw.py` | 懸鏈線 + 力三角形 | Catenary formed by a hanging spring chain, with a force-triangle equilibrium check. |
| `hw_20250619_7-1.py` | 雙介質駐波 | Standing wave across two media of different mass density. |
| `hw_20250619_7-2.py` | 彈簧落下 (slinky drop) | Falling slinky; compares free-end velocity against centre-of-mass velocity. |
