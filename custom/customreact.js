function customreact(maincontainer, container) {
    let domelemnet = document.createElement(maincontainer.tye);
    domelemnet.innerHTML = maincontainer.children;
    for (const prop in maincontainer.props) {
        domelemnet.setAttribute(prop, maincontainer.props[prop])
    }
    container.appendChild(domelemnet);

}
let maincontainer = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: "click me to visit gooogle"

}
let container = document.getElementById('root');
customreact(maincontainer, container);