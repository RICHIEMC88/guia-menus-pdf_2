import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { Restaurant } from '../data/menu';

const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: '#FFFFFF',
  },
  header: {
    marginBottom: 30,
    borderBottom: 2,
    borderBottomColor: '#000000',
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 12,
    color: '#666666',
  },
  restaurantCard: {
    marginBottom: 20,
    padding: 15,
    border: 1,
    borderColor: '#EEEEEE',
    borderRadius: 5,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  details: {
    fontSize: 10,
    color: '#444444',
    marginBottom: 3,
  },
  rating: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#05a357',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    fontSize: 9,
    color: '#999999',
    borderTop: 1,
    borderTopColor: '#EEEEEE',
    paddingTop: 10,
  }
});

interface CatalogPDFProps {
  restaurants: Restaurant[];
  city: string;
}

export const CatalogPDF = ({ restaurants, city }: CatalogPDFProps) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>Uber Eats Catalog: {city}</Text>
        <Text style={styles.subtitle}>Available restaurants and top spots</Text>
      </View>

      {restaurants.map((r) => (
        <View key={r.id} style={styles.restaurantCard}>
          <Text style={styles.restaurantName}>{r.name}</Text>
          <Text style={styles.details}>{r.categories.join(' • ')}</Text>
          <Text style={styles.details}>{r.deliveryTime} • ${r.deliveryFee} Delivery Fee</Text>
          <Text style={styles.rating}>Rating: {r.rating} ({r.reviews}+ reviews)</Text>
        </View>
      ))}

      <Text style={styles.footer}>
        Generated on {new Date().toLocaleDateString()} • Uber Eats Clone
      </Text>
    </Page>
  </Document>
);
