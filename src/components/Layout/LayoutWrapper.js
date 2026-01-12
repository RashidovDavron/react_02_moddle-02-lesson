import styled from "styled-components";


const LayotWrapper = styled.section`
    display: flex;
    flex-direction: row;
    height: 100vh;
    color:white;
   

    ${({ darkMode }) => darkMode && `
        aside{
                height: 100% ;
                width: 220px;
                background-color: #444;
            }

            .rightSide{
                flex: 1;
                display: flex;
                flex-direction: column;

                header{
                    background-color: #445;
                }

                main{
                    background-color: #443;
                    flex: 1;
                }
            }
        `}
       
    
`;

export default LayotWrapper;