import "./TabItem.css"

const TabItem = props => {
    const {tabDetails, clickTab, activeTab} = props 
    const {tabId,displayText} = tabDetails

    const click = () => {
         clickTab(tabId)
    }
    
    const isActive = activeTab === tabId

    const activeClass = isActive ? "active-tab" : "normal-tab"

    return(
        <li className="list1">
            <button onClick={click} className={`btn ${activeClass}`} type="button">
                {displayText}
            </button>
        </li>
    )
}

export default TabItem