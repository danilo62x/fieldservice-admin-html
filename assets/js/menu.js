/* ===== Menu structure — ServPanel Field Service ===== */
(function (global) {
  global.MENU_SECTIONS = [
    {
      title: 'Principal',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: 'dashboard.html' },
      ],
    },
    {
      title: 'Operações',
      items: [
        { label: 'Ordens de Serviço', icon: 'zap', href: 'work-orders.html' },
        { label: 'Técnicos', icon: 'users', href: 'technicians.html' },
        { label: 'Clientes', icon: 'user', href: 'customers.html' },
        { label: 'Equipamentos', icon: 'package', href: 'equipment.html' },
      ],
    },
    {
      title: 'Relatórios',
      items: [
        { label: 'Gráficos & Analytics', icon: 'chart', href: 'charts.html' },
        { label: 'Caixa de entrada', icon: 'mail', href: 'inbox.html', badge: '3' },
        {
          label: 'Financeiro',
          icon: 'dollar',
          children: [
            { label: 'Faturas', icon: 'dollar', href: 'invoice.html' },
            { label: 'Cobrança', icon: 'tag', href: 'billing.html' },
          ],
        },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: 'profile.html' },
        { label: 'Configurações', icon: 'settings', href: 'settings.html' },
      ],
    },
  ];
})(window);
