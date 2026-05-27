"""Рис. 4. Неограниченность целевой функции.

Пример:
    Z = x1 + x2 -> max
    -x1 + x2 <= 2
    x1 - 2*x2 <= 2
    x1, x2 >= 0
Допустимая область неограниченна; в направлении (1, 1) Z растёт без ограничения.
"""
import matplotlib.pyplot as plt
import numpy as np

fig, ax = plt.subplots(figsize=(8, 7))

x = np.linspace(-0.5, 10, 400)

ax.plot(x, x + 2, 'b-', linewidth=2, label=r'$-x_1 + x_2 = 2$')
ax.plot(x, (x - 2) / 2, 'g--', linewidth=2, label=r'$x_1 - 2x_2 = 2$')

# Допустимая область: между линиями, x1, x2 >= 0
x_fill = np.linspace(0, 10, 400)
y_upper = x_fill + 2
y_lower = np.maximum((x_fill - 2) / 2, 0)
ax.fill_between(x_fill, y_lower, y_upper, color='red', alpha=0.2,
                label='Допустимая область (неограниченная)')

# Линии уровня Z
for c in [2, 4, 6, 8, 10]:
    y_lvl = c - x
    ax.plot(x, y_lvl, color='gray', linewidth=0.7, alpha=0.6)
    ax.text(c - 0.5, 0.3, f'Z={c}', fontsize=9, color='gray', rotation=-45)

# Стрелка направления роста
ax.annotate('', xy=(7, 7), xytext=(3, 3),
            arrowprops=dict(arrowstyle='->', color='black', linewidth=2))
ax.text(5, 5.5, 'направление\nроста Z',
        fontsize=11, fontweight='bold')

ax.set_xlim(-0.5, 10)
ax.set_ylim(-0.5, 10)
ax.set_xlabel(r'$x_1$', fontsize=12)
ax.set_ylabel(r'$x_2$', fontsize=12)
ax.axhline(0, color='k', linewidth=0.5)
ax.axvline(0, color='k', linewidth=0.5)
ax.grid(alpha=0.3)
ax.legend(loc='lower right', fontsize=9)
ax.set_title('Неограниченность целевой функции', fontsize=12)

plt.tight_layout()
plt.savefig('../figures/fig4_unbounded.png', dpi=200, bbox_inches='tight')
plt.close()
print('Saved: fig4_unbounded.png')
