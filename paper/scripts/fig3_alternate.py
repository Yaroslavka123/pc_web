"""Рис. 3. Альтернативный оптимум: линия уровня параллельна активному ребру.

Пример:
    Z = 2*x1 + 4*x2 -> max
    x1 + 2*x2 <= 8
    x1       <= 5
    x1, x2 >= 0
Граница x1 + 2*x2 = 8 параллельна линиям уровня Z=const,
поэтому весь отрезок этой границы является множеством оптимумов.
"""
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import Polygon

fig, ax = plt.subplots(figsize=(8, 7))

x = np.linspace(-0.5, 8, 400)

ax.plot(x, (8 - x) / 2, 'b-', linewidth=2, label=r'$x_1 + 2x_2 = 8$')
ax.axvline(5, color='g', linestyle='--', linewidth=2, label=r'$x_1 = 5$')

verts = [(0, 0), (5, 0), (5, 1.5), (0, 4)]
poly = Polygon(verts, closed=True, alpha=0.25, color='red',
               label='Допустимая область')
ax.add_patch(poly)

# Линии уровня Z = 2 x1 + 4 x2 (наклон совпадает с границей)
for c in [4, 8, 12, 16]:
    y_lvl = (c - 2 * x) / 4
    ax.plot(x, y_lvl, color='gray', linewidth=0.8, alpha=0.6)
    ax.text(7, (c - 2 * 7) / 4, f'Z={c}', fontsize=9, color='gray')

# Отрезок оптимумов (от (0, 4) до (5, 1.5)): Z = 16 на всём отрезке
opt_x = np.linspace(0, 5, 30)
opt_y = (8 - opt_x) / 2
ax.plot(opt_x, opt_y, color='black', linewidth=4, alpha=0.8,
        label='Множество оптимумов, Z*=16')

ax.plot(0, 4, 'ko', markersize=9)
ax.plot(5, 1.5, 'ko', markersize=9)
ax.annotate('(0, 4)', xy=(0, 4), xytext=(-0.5, 4.4), fontsize=10)
ax.annotate('(5, 1.5)', xy=(5, 1.5), xytext=(5.3, 1.7), fontsize=10)

ax.set_xlim(-1, 8)
ax.set_ylim(-1, 6)
ax.set_xlabel(r'$x_1$', fontsize=12)
ax.set_ylabel(r'$x_2$', fontsize=12)
ax.axhline(0, color='k', linewidth=0.5)
ax.axvline(0, color='k', linewidth=0.5)
ax.grid(alpha=0.3)
ax.legend(loc='upper right', fontsize=9)
ax.set_title('Альтернативный оптимум (множество решений)', fontsize=12)

plt.tight_layout()
plt.savefig('../figures/fig3_alternate.png', dpi=200, bbox_inches='tight')
plt.close()
print('Saved: fig3_alternate.png')
