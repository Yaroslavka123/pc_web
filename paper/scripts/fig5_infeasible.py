"""Рис. 5. Несовместная система ограничений.

Пример:
    x1 + x2 <= 2
    x1 + x2 >= 5
    x1, x2 >= 0
Полуплоскости не имеют общих точек.
"""
import matplotlib.pyplot as plt
import numpy as np

fig, ax = plt.subplots(figsize=(8, 7))

x = np.linspace(-0.5, 7, 400)

ax.plot(x, 2 - x, 'b-', linewidth=2, label=r'$x_1 + x_2 = 2$')
ax.plot(x, 5 - x, 'g--', linewidth=2, label=r'$x_1 + x_2 = 5$')

# Заштрихуем "разрешённые" области каждого ограничения
x_fill = np.linspace(0, 6, 400)

# x1+x2<=2: ниже синей
ax.fill_between(x_fill, 0, np.maximum(2 - x_fill, 0), color='blue',
                alpha=0.18, label=r'$x_1 + x_2 \leq 2$')

# x1+x2>=5: выше зелёной
ax.fill_between(x_fill, np.maximum(5 - x_fill, 0), 7, color='green',
                alpha=0.18, label=r'$x_1 + x_2 \geq 5$')

ax.text(3, 3.5, 'Пересечения нет',
        fontsize=14, fontweight='bold', color='darkred',
        ha='center',
        bbox=dict(boxstyle='round', facecolor='white',
                  edgecolor='darkred'))

ax.set_xlim(-0.5, 7)
ax.set_ylim(-0.5, 7)
ax.set_xlabel(r'$x_1$', fontsize=12)
ax.set_ylabel(r'$x_2$', fontsize=12)
ax.axhline(0, color='k', linewidth=0.5)
ax.axvline(0, color='k', linewidth=0.5)
ax.grid(alpha=0.3)
ax.legend(loc='upper right', fontsize=10)
ax.set_title('Несовместная система ограничений', fontsize=12)

plt.tight_layout()
plt.savefig('../figures/fig5_infeasible.png', dpi=200, bbox_inches='tight')
plt.close()
print('Saved: fig5_infeasible.png')
