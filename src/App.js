import { CssBaseline } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { create } from 'jss';
import rtl from 'jss-rtl';
import * as React from 'react';
import Header from './components/header_footer/header';
import Featured from './components/featured/index';
import ConcertInfo from './components/concertinfo';
import './assets/styles.css'
import HighLights from './components/highlights';
import Pricing from './components/pricing';
import Location from './components/location';
import Footer from './components/header_footer/footer';



const jss = create({
  plugins: [rtl()],
});

const theme = createTheme({
  // direction: 'rtl',
  palette: {
    primary: {
      main: '#1976d2',
    },
  },
  typography: {
    fontFamily: "'El Messiri', sans-serif",
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div style={{ height: "1500px", overflowX: "hidden" }}>

        <Header></Header>
        <Featured> </Featured>
        <ConcertInfo></ConcertInfo>
        <HighLights></HighLights>
        <Pricing></Pricing>
        <Location></Location>
        <Footer></Footer>

      </div>
    </ThemeProvider>
  );
}

export default App;  