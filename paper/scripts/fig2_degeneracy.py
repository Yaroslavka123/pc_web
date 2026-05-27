"""Рис. 2. Вырожденная вершина: три ограничения пересекаются в одной точке.

Пример:
    x1 + x2 <= 6
    x1      <= 4
    x2      <= 4
    x1 + 2*x2 <= 8
В точке (4, 2) три ограничения активны одновременно.
"""
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import Polygon

fig, ax = plt.subplots(figsize=(7.5, 7))

x = np.linspace(-0.5, 7, 400)

ax.plot(x, 6 - x, 'b-', linewidth=2, label=r'$x_1 + x_2 = 6$')
ax.axvline(4, color='g', linestyle='--', linewidth=2, label=r'$x_1 = 4$')
ax.plot(x, (8 - x) / 2, 'm:', linewidth=2, label=r'$x_1 + 2x_2 = 8$')
ax.axhline(4, color='orange', linestyle='-.', linewidth=2, label=r'$x_2 = 4$')

# Допустимое множество (приближённо)
verts = [(0, 0), (4, 0), (4, 2), (0, 4)]
poly = Polygon(verts, closed=True, alpha=0.25, color='red',
               label='Допустимая область')
ax.add_patch(poly)

# Вырожденная вершина
ax.plot(4, 2, 'ko', markersize=12)
ax.annotate('Вырожденная\nвершина (4, 2)', xy=(4, 2), xytext=(4.7, 3.3),
            fontsize=11,
            arrowprops=dict(arrowstyle='->', color='black'))

ax.set_xlim(-0.5, 7)
ax.set_ylim(-0.5, 6)
ax.set_xlabel(r'$x_1$', fontsize=12)
ax.set_ylabel(r'$x_2$', fontsize=12)
ax.axhline(0, color='k', linewidth=0.5)
ax.axvline(0, color='k', linewidth=0.5)
ax.grid(alpha=0.3)
ax.legend(loc='upper right', fontsize=9)
ax.set_title('Вырожденная вершина (три активных ограничения)',
             fontsize=12)

plt.tight_layout()
plt.savefig('../figures/fig2_degeneracy.png', dpi=200, bbox_inches='tight')
plt.close()
print('Saved: fig2_degeneracy.png')
