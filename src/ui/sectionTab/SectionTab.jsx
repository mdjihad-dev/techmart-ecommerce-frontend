
const SectionTab = ({setTab, cart}) => {
    return (
            <div className="tabs tabs-box flex justify-center items-center flex-row py-8">
                <input onClick={() => setTab('View All')} type="radio" name="my_tabs_1" className="tab px-7 rounded-2xl font-semibold" aria-label="View All" defaultChecked/>
                <input onClick={() => setTab('Add Card')} type="radio" name="my_tabs_1" className="tab px-7 rounded-2xl font-semibold" aria-label={`Add Card ${cart.length}`}/>
            </div>
    );
};
export default SectionTab;