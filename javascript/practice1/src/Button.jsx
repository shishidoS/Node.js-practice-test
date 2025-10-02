function Button(props) {
    const {type,disabled,onClick,children,twoClick} = props;

    const modalAlert = () => {
        alert('ボタンがクリックされました');
    };

    return (<>
        <button type="button" onClick={modalAlert}>
            <i>🐶</i>
            <span>クリックだぜ</span>
        </button>

        <button type="button" disabled={disabled} onClick={onClick}>
            {children}
        </button>
        <button type="button" disabled={disabled} onClick={twoClick}>
            減算
        </button>
    </>);
}

export default Button;