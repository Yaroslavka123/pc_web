"""Рис. 1. Геометрическая интерпретация задачи примера М-метода.

Задача:
    Z = 5*x1 + 4*x2 -> max
    x1 + x2 = 8
    2*x1 + x2 <= 14
    3*x1 + 4*x2 >= 18
    x1, x2 >= 0
"""
import matplotlib.pyplot as plt
import numpy as np

fig, ax = plt.subplots(figsize=(8, 7))

x = np.linspace(-1, 10, 400)

# Прямые ограничений
ax.plot(x, 8 - x, 'b-', linewidth=2, label=r'$x_1 + x_2 = 8$')
ax.plot(x, 14 - 2 * x, 'g--', linewidth=2, label=r'$2x_1 + x_2 = 14$')
ax.plot(x, (18 - 3 * x) / 4, 'm:', linewidth=2, label=r'$3x_1 + 4x_2 = 18$')

# Допустимый отрезок: на прямой x1 + x2 = 8 от (0, 8) до (6, 2)
seg_x = np.linspace(0, 6, 50)
seg_y = 8 - seg_x
ax.plot(seg_x, seg_y, color='red', linewidth=5, alpha=0.65,
        label='Допустимое множество')

# Линии уровня целевой функции
for c in [16, 24, 32, 38]:
    y_lvl = (c - 5 * x) / 4
    ax.plot(x, y_lvl, color='gray', linewidth=0.8, alpha=0.7)
    ax.text(8.5, (c - 5 * 8.5) / 4, f'Z={c}', fontsize=9, color='gray')

# Оптимальная точка
ax.plot(6, 2, 'ko', markersize=10)
ax.annotate('Оптимум (6, 2), Z*=38', xy=(6, 2), xytext=(6.5, 4.5),
            fontsize=11,
            arrowprops=dict(arrowstyle='->', color='black'))

# Угловая точка (0, 8)
ax.plot(0, 8, 'ko', markersize=6)
ax.annotate('(0, 8), Z=32', xy=(0, 8), xytext=(-0.5, 9), fontsize=10)

ax.set_xlim(-1, 10)
ax.set_ylim(-1, 10)
ax.set_xlabel(r'$x_1$', fontsize=12)
ax.set_ylabel(r'$x_2$', fontsize=12)
ax.axhline(0, color='k', linewidth=0.5)
ax.axvline(0, color='k', linewidth=0.5)
ax.grid(alpha=0.3)
ax.legend(loc='upper right', fontsize=10)
ax.set_title('Геометрическая интерпретация задачи М-метода', fontsize=12)

plt.tight_layout()
plt.savefig('../figures/fig1_geometry.png', dpi=200, bbox_inches='tight')
plt.close()
print('Saved: fig1_geometry.png')
