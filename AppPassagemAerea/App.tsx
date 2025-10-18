import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar, ImageBackground, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';

export default function FlightTicket() {
  const [qrCodeLink, setQrCodeLink] = useState('');

  const [fontReady] = useFonts({
    'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
    'Poppins-Light': require('./assets/fonts/Poppins-Light.ttf'),
    'Poppins-Regular': require('./assets/fonts/Poppins-Regular.ttf'),
  });

  useEffect(() => {
    const encodedData = encodeURIComponent('https://www.voegol.com.br/');
    const randomQuery = `&x=${Math.random()}`;
    setQrCodeLink(`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodedData}${randomQuery}`);
  }, []);

  const backgroundImage = {
    uri: 'https://images.unsplash.com/photo-1502920514313-52581002a659?q=80&w=2070&auto=format&fit=crop',
  };

  if (!fontReady) return null;

  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />

      <ImageBackground source={backgroundImage} style={styles.headerImage} resizeMode="cover">
        <View style={styles.overlay}>
          <Text style={styles.headerTitle}>Cartão de Embarque</Text>
          <Text style={styles.headerSubtitle}>Faltam 8 dias para sua viagem</Text>
        </View>
      </ImageBackground>

      <View style={styles.content}>
        <View style={styles.ticket}>
          {/* Trecho do voo */}
          <View style={styles.routeRow}>
            <View style={styles.cityBlock}>
              <Text style={styles.cityName}>SÃO PAULO</Text>
              <Text style={styles.cityCode}>GRU</Text>
            </View>

            <View style={styles.flightIcon}>
              <Ionicons name="airplane" size={22} color="#000" />
              <Text style={styles.flightTime}>2h 55m</Text>
            </View>

            <View style={[styles.cityBlock, { alignItems: 'flex-end' }]}>
              <Text style={styles.cityName}>BUENOS AIRES</Text>
              <Text style={styles.cityCode}>EZE</Text>
            </View>
          </View>

          {/* Passageiro */}
          <View style={styles.passengerSection}>
            <Text style={styles.label}>PASSAGEIRO</Text>
            <Text style={styles.mainValue}>José Silva</Text>
          </View>

          {/* Data e embarque */}
          <View style={styles.doubleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>DATA</Text>
              <Text style={styles.mainValue}>25 de Out.</Text>
            </View>
            <View style={{ flex: 1, alignItems: 'flex-end' }}>
              <Text style={styles.label}>EMBARQUE</Text>
              <Text style={styles.mainValue}>09:40</Text>
            </View>
          </View>

          {/* Linha de corte */}
          <View style={styles.cutLine}>
            <View style={styles.circleLeft} />
            <View style={styles.dottedContainer}>
              {Array.from({ length: 25 }).map((_, idx) => (
                <View key={idx} style={styles.dot} />
              ))}
            </View>
            <View style={styles.circleRight} />
          </View>

          {/* Parte inferior */}
          <View style={styles.bottomSection}>
            <View style={styles.details}>
              <View style={styles.doubleRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>VOO</Text>
                  <Text style={styles.secondaryValue}>G3 8042</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>ASSENTO</Text>
                  <Text style={styles.secondaryValue}>12B</Text>
                </View>
              </View>

              <View style={[styles.doubleRow, { marginTop: 18 }]}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>TERMINAL</Text>
                  <Text style={styles.secondaryValue}>2</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>PORTÃO</Text>
                  <Text style={styles.secondaryValue}>A17</Text>
                </View>
              </View>
            </View>

            <View style={styles.qrWrapper}>
              {qrCodeLink ? (
                <Image source={{ uri: qrCodeLink }} style={{ width: 100, height: 100 }} />
              ) : (
                <View />
              )}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#000',
  },
  headerImage: {
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    color: '#fff',
  },
  headerSubtitle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: '#fff',
    marginTop: 6,
  },
  content: {
    padding: 22,
    marginTop: -90,
  },
  ticket: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 10,
  },
  routeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  cityBlock: {
    alignItems: 'flex-start',
  },
  cityName: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#777',
    textTransform: 'uppercase',
  },
  cityCode: {
    fontFamily: 'Poppins-Bold',
    fontSize: 46,
    color: '#111',
  },
  flightIcon: {
    alignItems: 'center',
  },
  flightTime: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#444',
    marginTop: 3,
  },
  passengerSection: {
    marginBottom: 24,
  },
  label: {
    fontFamily: 'Poppins-Light',
    fontSize: 13,
    color: '#888',
    marginBottom: 4,
  },
  mainValue: {
    fontFamily: 'Poppins-Bold',
    fontSize: 22,
    color: '#111',
  },
  doubleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cutLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 24,
  },
  dottedContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 8,
  },
  dot: {
    width: 8,
    height: 2,
    backgroundColor: '#ccc',
  },
  circleLeft: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#000',
    right: 30,
  },
  circleRight: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#000',
    left: 30,
  },
  bottomSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  details: {
    flex: 1,
  },
  secondaryValue: {
    fontFamily: 'Poppins-Bold',
    fontSize: 18,
    color: '#111',
  },
  qrWrapper: {
    marginLeft: 16,
    width: 100,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
});