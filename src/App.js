import './App.scss';
import "bootstrap/dist/css/bootstrap.min.css"
import StyledButton from './components/Button';
import DangerButton from './components/Button/DangerButton';
import GlobalStyle from './components/Style/GlobalStyle';
import Layot from './components/Layout';

function App() {
  return (
    <>
      <GlobalStyle />
      <Layot>
        <div className="App">
          <div className="container py-4">
            <StyledButton className='m-2'>
              Stlyed Button
              <span>new</span>
            </StyledButton>

            <StyledButton type="primary" className='m-2'>
              Stlyed Button
              <span>new</span>
            </StyledButton>

            <DangerButton>Danger Button</DangerButton>

          </div>
        </div >
      </Layot>

    </>
  );
}

export default App;
