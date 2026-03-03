const pokemons = [
    {id: "P001", name: "Pikachu", type: "Electric", level: "36", hp: "60"},
    {id: "P002", name: "Charmande", type: "Normal", level: "9", hp: "25"},
    {id: "P003", name: "Doraemon", type: "Water", level: "67", hp: "357"},
    {id: "P004", name: "Mavuika", type: "Fire", level: "98", hp: "500"}
];

// case 1
const listPokemon = () => {
    const showListPokemon = pokemons.forEach((pokemon) => {
        return `Id: ${pokemon.id} | Name: ${pokemon.name} | Type: ${pokemon.type} | Level: ${pokemon.level} | Hp: ${pokemon.hp}`
    });
    alert(showListPokemon);
}

// case 2
const addPokemon = () => {
    const enterId = prompt("Nhập id pokemon:");
    const enterName = prompt("Nhập name pokemon:").toLowerCase();
    const enterType = prompt("Nhập type pokemon:");
    const enterLevel = +prompt("Nhập level pokemon:");
    const enterHp = +prompt("Nhập hp pokemon:");
    const checkId = pokemons.some((ids) => {
        return ids.id === enterId;
    });
    const checkName = pokemons.some((names) => {
        return names.name === enterName;
    })
    if (checkId) {
        alert("Id đã tồn tại, vui lòng nhập lại!");
        if (checkName) {
            alert("Tên đã tồn tại, vui lòng nhập tên khác!")
        } else {
            if (enterType !==  'Electric' && enterType !== 'Fire' && enterType !== 'Water'
                && enterType !== 'Grass' && enterType !== 'Psychic' && enterType !== 'Normal') {
                    console.log("Type không hợp lệ, vui lòng nhập lại!");
                }

            if (isNaN(enterLevel) || enterLevel < 1 || enterLevel> 100) {
                console.log("Level không hợp lệ, vui lòng chọn từ (1-100)!");
            }

            if (isNaN(enterHp) || enterHp <0) {
                console.log("Hp không hợp lệ, vui lòng nhập lại");
            }

            const addPokemons = {
                id: enterId,
                name: enterName,
                type: enterType,
                level: enterLevel,
                hp: enterHp
            }


            pokemons.push(addPokemons);

            console.log("Đã thêm pokemon thành công");
            
        }
    } 
}

// case 3
const deletePokemon = () => {
    const enterDeletePokemonName = prompt("Nhập tên pokemon cần xóa:");
    const seacrhNamePokemon = pokemons.find(s => s.name === enterDeletePokemonName);

    if (!seacrhNamePokemon) {
        console.log(`Pokemon ${enterDeletePokemonName} không có trong đội`);
    } else {
        const choiceYesOrNo = prompt("Nhập lựa chọn (yes or no)").toLowerCase();
        switch (choiceYesOrNo) {
            case 'yes':
                
                break;
        
            case 'no':
                console.log("Đã hủy thao tác xóa");
                break;
            
            default:
                alert("Không hợp lệ, vui lòng chọn yes or no")
                break;
        }
    }
}

// case 4
const displayTheList = () => {

}

let choice;
const showMenu = () => {
    choice = +prompt(` ======== Hệ thống pokemon ========
        1. Khởi tạo đội hình
        2. Thêm Pokemon
        3. Xóa pokemon
        4. hiển  thị danh sách đội hình
        5. Cập nhật thông tin pokemon
        6. Tìm pokemon
        7. lọc pokemon theo hệ
        8. Tính tổng sức mạnh đội hình
        9. Sắp xếp đội hình theo cấp độ
        10. Kiểm tra độ cân bằng đội hình theo hệ (Type Coverage Check)
        11. Thoát
        `);
}
do {
    showMenu();
    switch (choice) {
        case 1:
            listPokemon();
            break;
    
        case 2:
            addPokemon();
            break;
    
        case 3:
            deletePokemon();
            break;
    
        case 4:
            
            break;
    
        case 5:
            
            break;
    
        case 6:
            
            break;
    
        case 7:
            
            break;
    
        case 8:
            
            break;
    
        case 9:
            
            break;
    
        case 10:
            
            break;
    
        case 11:
            alert("Thoát chương trình, xem kết quả tại f12")
            break;
    
        default:
            alert("Lựa chọn không hợp lệ, vui lòng chọn lại!")
            break;
    }
} while (choice !== 11);