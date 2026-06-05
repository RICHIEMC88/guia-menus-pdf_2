import { Document, Page, Text, View, StyleSheet, Link } from '@react-pdf/renderer';
import { MenuItem } from '../data/menu';

const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: '#FFFFFF',
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 20,
    borderBottom: 2,
    borderBottomColor: '#000000',
    paddingBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  restaurantInfo: {
    flex: 1,
  },
  restaurantName: {
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: -1,
  },
  restaurantSub: {
    fontSize: 10,
    color: '#05a357',
    marginTop: 5,
    fontWeight: 'bold',
  },
  // Navigation styles (Web-like)
  navContainer: {
    backgroundColor: '#F7F7F7',
    padding: 15,
    borderRadius: 8,
    marginBottom: 30,
  },
  navTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#666666',
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  navLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  navLink: {
    fontSize: 10,
    color: '#000000',
    backgroundColor: '#FFFFFF',
    padding: '5 10',
    borderRadius: 20,
    border: 1,
    borderColor: '#EEEEEE',
    textDecoration: 'none',
  },
  categorySection: {
    marginBottom: 30,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: 1,
    borderBottomColor: '#000000',
    paddingBottom: 5,
    marginBottom: 15,
    marginTop: 20,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  backToTop: {
    fontSize: 8,
    color: '#666666',
    textDecoration: 'none',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
    paddingBottom: 10,
    borderBottom: 1,
    borderBottomColor: '#F9F7F9',
  },
  itemDetails: {
    flex: 1,
    paddingRight: 30,
  },
  itemName: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 3,
  },
  itemDescription: {
    fontSize: 9,
    color: '#666666',
    lineHeight: 1.4,
  },
  itemPrice: {
    fontSize: 11,
    fontWeight: 'bold',
    width: 70,
    textAlign: 'right',
  },
  footer: {
    marginTop: 40,
    paddingTop: 20,
    borderTop: 1,
    borderTopColor: '#EEEEEE',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 8,
    color: '#999999',
  },
  webButton: {
    backgroundColor: '#000000',
    color: '#FFFFFF',
    fontSize: 9,
    padding: '6 15',
    borderRadius: 20,
    textDecoration: 'none',
    fontWeight: 'bold',
  }
});

interface MenuPDFProps {
  items: MenuItem[];
  restaurantName: string;
}

export const MenuPDF = ({ items, restaurantName }: MenuPDFProps) => {
  const categories = Array.from(new Set(items.map(item => item.category)));

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header con ID para navegación */}
        <View style={styles.header} id="top">
          <View style={styles.restaurantInfo}>
            <Text style={styles.restaurantName}>{restaurantName.toUpperCase()}</Text>
            <Text style={styles.restaurantSub}>ORDENA AHORA • ENTREGA GRATIS</Text>
          </View>
          <Link style={styles.webButton} src="https://www.ubereats.com">Ver en Uber Eats</Link>
        </View>

        {/* Carrusel / Navegación (Estilo Web) */}
        <View style={styles.navContainer}>
          <Text style={styles.navTitle}>Explorar Categorías</Text>
          <View style={styles.navLinks}>
            {categories.map(cat => (
              <Link 
                key={cat} 
                style={styles.navLink} 
                src={`#${cat.replace(/\s+/g, '')}`}
              >
                {cat}
              </Link>
            ))}
          </View>
        </View>

        {/* Menú */}
        {categories.map(category => (
          <View key={category} style={styles.categorySection} id={category.replace(/\s+/g, '')}>
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryTitle}>{category}</Text>
              <Link style={styles.backToTop} src="#top">↑ Volver arriba</Link>
            </View>
            
            {items
              .filter(item => item.category === category)
              .map(item => (
                <View key={item.id} style={styles.itemRow}>
                  <View style={styles.itemDetails}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemDescription}>{item.description}</Text>
                  </View>
                  <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
                </View>
              ))}
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Uber Eats Clone • {restaurantName}</Text>
          <Link style={styles.footerText} src="https://help.uber.com/ubereats">Centro de Ayuda</Link>
        </View>
      </Page>
    </Document>
  );
};
