import React from 'react';
import { Restaurant } from '../data/menu';

interface CityGuidePDFProps {
  restaurants: Restaurant[];
  cityName: string;
}

export const SimpleCityGuidePDF: React.FC<CityGuidePDFProps> = ({ restaurants, cityName }) => {
  return (
    <div 
      id="printable-guide"
      style={{ 
        width: '750px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        color: '#161616',
        background: '#fff4ef',
        margin: '0 auto',
        padding: '0',
      }}
    >
      {/* 1. PORTADA ESTILO APP */}
      <div style={{ 
        textAlign: 'center',
        padding: '60px 40px',
        background: 'linear-gradient(to bottom right, #ff441f, #ffb000)',
        color: '#ffffff',
        borderBottom: '5px solid #000000'
      }}>
        <div style={{ fontSize: '12px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '5px', marginBottom: '15px' }}>
          ★ Offline Super App ★
        </div>
        <h1 style={{ fontSize: '64px', fontWeight: '900', margin: 0, letterSpacing: '-3px', lineHeight: 0.9 }}>{cityName.toUpperCase()}</h1>
        <p style={{ fontSize: '18px', fontWeight: 'bold', marginTop: '20px', opacity: 0.9 }}>GUÍA GASTRONÓMICA COMPLETA</p>
        <div style={{ marginTop: '30px', display: 'inline-block', background: 'black', color: 'white', padding: '10px 25px', borderRadius: 'full', fontSize: '12px', fontWeight: 'bold' }}>
          INCLUYE TODOS LOS MENÚS
        </div>
      </div>

      {/* 2. "PANTALLA" DE EXPLORACIÓN (HOME DE LA CIUDAD) */}
      <div style={{ padding: '40px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: '900', marginBottom: '25px', color: '#000' }}>Explora Restaurantes</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
          {restaurants.map((restaurant) => (
            <div key={restaurant.id} style={{ 
              padding: '25px', 
              background: 'white',
              borderRadius: '32px',
              border: '1px solid rgba(0,0,0,0.05)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
              pageBreakInside: 'avoid'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                 <div>
                    <h3 style={{ fontSize: '22px', fontWeight: '900', margin: 0 }}>{restaurant.name}</h3>
                    <p style={{ fontSize: '11px', fontWeight: '900', color: '#ff441f', textTransform: 'uppercase', marginTop: '4px' }}>
                      {restaurant.categories.join(' • ')}
                    </p>
                 </div>
                 <div style={{ background: '#f2faf5', padding: '8px 15px', borderRadius: '15px', fontSize: '14px', fontWeight: '900', color: '#06C167' }}>
                   ★ {restaurant.rating}
                 </div>
              </div>
              <div style={{ fontSize: '13px', color: '#666', marginTop: '15px', paddingBottom: '15px', borderBottom: '1px solid #f7f0e6' }}>
                Desliza hacia abajo para ver el menú completo de este restaurante.
              </div>
              <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <span style={{ fontSize: '12px', fontWeight: 'bold' }}>{restaurant.deliveryTime} • {restaurant.priceRange}</span>
                 <span style={{ fontSize: '10px', fontWeight: '900', color: '#ff441f', textTransform: 'uppercase' }}>Sección {restaurant.name} ›</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. "PANTALLAS" DE MENÚS DETALLADOS (UNA POR CADA RESTAURANTE) */}
      <div style={{ borderTop: '2px solid #000' }}>
        {restaurants.map((restaurant) => (
          <div key={`menu-${restaurant.id}`} style={{ padding: '40px', background: '#fff', borderBottom: '20px solid #fff4ef' }}>
            <div style={{ 
              background: 'linear-gradient(to right, #000, #333)', 
              margin: '-40px -40px 40px -40px', 
              padding: '40px', 
              color: 'white' 
            }}>
              <p style={{ fontSize: '10px', fontWeight: '900', color: '#06C167', textTransform: 'uppercase', letterSpacing: '2px' }}>Menú Detallado</p>
              <h2 style={{ fontSize: '42px', fontWeight: '900', margin: '5px 0' }}>{restaurant.name}</h2>
              <p style={{ fontSize: '14px', opacity: 0.7 }}>{restaurant.city} • {restaurant.categories.join(' • ')}</p>
            </div>

            {/* Agrupamos por categorías dentro del menú del restaurante */}
            {Array.from(new Set(restaurant.menu.map(i => i.category))).map(cat => (
              <div key={cat} style={{ marginBottom: '40px', pageBreakInside: 'avoid' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <div style={{ width: '6px', height: '24px', background: '#ff441f', borderRadius: '3px' }} />
                  <h4 style={{ fontSize: '22px', fontWeight: '900', margin: 0, textTransform: 'uppercase' }}>{cat}</h4>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {restaurant.menu.filter(i => i.category === cat).map(item => (
                    <div key={item.id} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      gap: '20px', 
                      padding: '15px', 
                      background: '#f9f9f9', 
                      borderRadius: '20px',
                      border: '1px solid #eee'
                    }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '16px', fontWeight: '900' }}>{item.name}</div>
                        <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>{item.description}</div>
                        <div style={{ marginTop: '10px', fontSize: '18px', fontWeight: '900', color: '#ff441f' }}>${item.price.toFixed(2)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div style={{ 
        backgroundColor: '#000000',
        color: '#ffffff',
        padding: '50px 40px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '24px', fontWeight: '900', marginBottom: '10px' }}>UBER EATS CLONE</h2>
        <p style={{ fontSize: '12px', color: '#06C167', fontWeight: 'bold' }}>TU CIUDAD EN TU BOLSILLO</p>
        <p style={{ fontSize: '10px', color: '#444', marginTop: '30px' }}>
          GENERADO EL {new Date().toLocaleString()} • DISFRUTA TU EXPERIENCIA OFFLINE
        </p>
      </div>
    </div>
  );
};
