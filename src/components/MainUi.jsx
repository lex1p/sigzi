import { useState } from "react"
import { Prism } from "react-syntax-highlighter"


const MainUi = () => {

    const [toggle, setToggle] = useState(true);
    const [bblr, setBblr] = useState(localStorage.getItem('bblr'));
    const [bbrr, setBbrr] = useState(localStorage.getItem('bbrr'));
    const [btlr, setBtlr] = useState(localStorage.getItem('btlr'));
    const [btrr, setBtrr] = useState(localStorage.getItem('btrr'));
    const [color, setColor] = useState(localStorage.getItem('color'));

    const colorToggle = () =>{
        0
        setToggle(false);
    }
    const radiusToggle = () =>{
        setToggle(true);
    }

    const btlrChange = (e) =>{
        const change = Number(e.target.value) || localStorage.getItem('btlr');
         localStorage.setItem('btlr', change)
        setBtlr(localStorage.getItem('btlr'));
    }
    const btrrChange = (e) =>{
        const change = Number( e.target.value) || localStorage.getItem('btrr')
        localStorage.setItem('btrr', change)
        setBtrr(localStorage.getItem('btrr'));
    }
    const bblrChange = (e) =>{
        const change = Number(e.target.value) || localStorage.getItem('bblr');
        localStorage.setItem('bblr', change)
        setBblr(localStorage.getItem('bblr'));
    }
    const bbrrChange = (e) =>{
        const change = Number(e.target.value) || localStorage.getItem(bbrr);
        localStorage.setItem('bbrr', change)
        setBbrr(localStorage.getItem("bbrr"));
    }

    const colorChange = (e) => {
        const change = e.target.value || localStorage.getItem('color');
        setColor(change);
        localStorage.setItem('color', change);
    }
  return (
    <div jm className='mainUi'>
        <section className='controlUi i'>
            <div className='controls ii'>
                <section className='toggle iii'>
                    <button onClick={radiusToggle} className='btn' aria-expanded = 'true' aria-controls="radius">Radius</button>
                    <button onClick = {colorToggle} className='btn'>Color</button>
                </section>
                <section className='panel iii'>
                    {toggle? <div htmlFor='radius' className="radius">
                    <p>Radius</p>
                        <label htmlFor="bblr">Border Bottom L R</label> 
                        <input id="bblr
                        lr" max={150} value={bblr} type="range" onChange={bblrChange}></input> 
                        <label htmlFor="bbrr">Border Bottom R R</label>
                        <input id="bbrr" value={bbrr} max={150} type="range" onChange={bbrrChange}></input>
                        <label htmlFor="btlr">Border Top L R</label>
                        <input id="btlr" value={btlr} max={150} type="range" onChange={btlrChange}></input>
                        <label htmlFor="btrr">Border Top R R</label>
                        <input id="btrr" value= {btrr} max={150} type="range" onChange={btrrChange}></input>
                    </div>: <div htmlFor='color' className="color">
                        <p>Choose color</p>

                        <input onChange={colorChange} value ={color}type="color"></input>
                    </div>}
                    
                </section>
            </div>

            <div className='viewPort ii'>
                <div style={{borderTopLeftRadius: `${btlr}px`,
                borderBottomLeftRadius: `${bblr}px`,
                borderTopRightRadius: `${btrr}px`,
                borderBottomRightRadius: `${bbrr}px`,backgroundColor: color}} className='element'></div>
            </div>
        </section>



        <section className='codeDisp i'>
            <Prism language="css" showLineNumbers className='code' >
                {`.element {
    border-bottom-left-radius: ${bblr}; 
    border-bottom-right-radius: ${bbrr}; 
    border-top-left-radius: ${btlr};
    border-top-right-radius: ${btrr};
    background-color: ${color}; 
      }`}
            </Prism>
        </section>
    </div>
  )
}

export default MainUi