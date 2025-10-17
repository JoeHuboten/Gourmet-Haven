export default function MenuPage() {
  const menuCategories = [
    {
      name: 'Appetizers',
      items: [
        {
          name: 'French Onion Soup',
          description: 'Classic caramelized onion soup with Gruyère crouton',
          price: '$12.00',
        },
        {
          name: 'Bruschetta Trio',
          description: 'Tomato basil, olive tapenade, and goat cheese',
          price: '$14.00',
        },
        {
          name: 'Oysters Rockefeller',
          description: 'Fresh oysters with spinach, herbs, and cheese',
          price: '$18.00',
        },
        {
          name: 'Crab Cakes',
          description: 'Pan-seared Maryland crab cakes with remoulade sauce',
          price: '$16.00',
        },
      ],
    },
    {
      name: 'Main Courses',
      items: [
        {
          name: 'Grilled Ribeye Steak',
          description: 'Prime ribeye grilled to perfection, served with roasted vegetables and truffle butter',
          price: '$42.00',
        },
        {
          name: 'Lobster Thermidor',
          description: 'Fresh Atlantic lobster in a creamy cognac sauce, gratinated with Gruyère cheese',
          price: '$56.00',
        },
        {
          name: 'Pan-Seared Duck Breast',
          description: 'Crispy duck breast with cherry reduction and duchess potatoes',
          price: '$38.00',
        },
        {
          name: 'Wild Mushroom Risotto',
          description: 'Creamy arborio rice with porcini, shiitake, and truffle oil',
          price: '$28.00',
        },
        {
          name: 'Chilean Sea Bass',
          description: 'Miso-glazed sea bass with bok choy and jasmine rice',
          price: '$44.00',
        },
        {
          name: 'Filet Mignon',
          description: 'Tender beef tenderloin with béarnaise sauce and asparagus',
          price: '$48.00',
        },
      ],
    },
    {
      name: 'Desserts',
      items: [
        {
          name: 'Chocolate Soufflé',
          description: 'Rich Belgian chocolate soufflé with vanilla ice cream and fresh berries',
          price: '$14.00',
        },
        {
          name: 'Crème Brûlée',
          description: 'Classic French custard with caramelized sugar crust',
          price: '$12.00',
        },
        {
          name: 'Tiramisu',
          description: 'Italian mascarpone dessert with espresso and cocoa',
          price: '$13.00',
        },
        {
          name: 'Lemon Tart',
          description: 'Tangy lemon curd tart with meringue and raspberry coulis',
          price: '$11.00',
        },
      ],
    },
    {
      name: 'Beverages',
      items: [
        {
          name: 'House Wine Selection',
          description: 'Red, white, or rosé wine by the glass',
          price: '$12.00',
        },
        {
          name: 'Premium Cocktails',
          description: 'Handcrafted cocktails by our mixologists',
          price: '$15.00',
        },
        {
          name: 'Artisan Coffee',
          description: 'Espresso, cappuccino, latte, or americano',
          price: '$5.00',
        },
        {
          name: 'Fresh Juices',
          description: 'Orange, grapefruit, or seasonal fruit juice',
          price: '$6.00',
        },
      ],
    },
  ]

  return (
    <div className="bg-background text-text-main min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-text-main">Our Menu</h1>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-lg text-text-subtle">
            Discover our carefully curated selection of exceptional dishes
          </p>
        </div>

        {menuCategories.map((category, index) => (
          <section key={index} className="mb-16">
            <h2 className="text-3xl font-bold mb-6 text-primary border-b border-surface pb-2">
              {category.name}
            </h2>
            <div className="grid gap-6">
              {category.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className="bg-surface p-6 rounded-lg hover:bg-opacity-80 transition-all duration-200"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold text-text-main">
                      {item.name}
                    </h3>
                    <span className="text-primary font-bold text-lg ml-4">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-text-subtle">{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="text-center mt-12 p-8 bg-surface rounded-lg">
          <p className="text-text-subtle mb-4">
            * Prices are subject to change. Please inform our staff of any dietary restrictions or allergies.
          </p>
          <p className="text-text-main font-semibold">
            All dishes are prepared with fresh, locally-sourced ingredients.
          </p>
        </div>
      </div>
    </div>
  )
}
