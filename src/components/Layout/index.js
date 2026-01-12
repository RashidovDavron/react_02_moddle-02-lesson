import LayotWrapper from "./LayoutWrapper";

const Layot = ({ children }) => {
    return (
        <LayotWrapper darkMode={true}>
            <aside className="p-3">
                123
            </aside>
            <div className="rightSide">
                <header className="p-3 shadow">logo</header>
                <main className="p-3">{children}</main>
            </div>
        </LayotWrapper>
    )
}

export default Layot;