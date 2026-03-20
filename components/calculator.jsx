import {View, TouchableOpacity, Text} from 'react-native';

const Calculator = ()=>{
    let numeros = [];
    let operacoes = ['+','-','X','%','=']
    for (let i = 0; i < 10; i++) {
        numeros.push(i);
    }

    return (
        <View style={{display:'flex', flexDirection:'row', }}>
            <View style={{display:'flex', flexDirection:'row', flexWrap:'wrap'}}>
                {
                    numeros.map((n,i)=>(
                        <TouchableOpacity key={i} style={{width:'33.33%',backgroundColor:'blue',height:'auto',borderRadius:'5px', margin:'auto'}}>
                            <Text style={{fontSize:'20px',color:'white'}}>{n}</Text>
                        </TouchableOpacity>
                    ))
                }
            </View>
            <View>
                {
                    operacoes.map((o, i)=>(
                        <TouchableOpacity key={i} style={{width:'33.33%',backgroundColor:'blue',height:'auto',borderRadius:'5px', margin:'auto'}}>
                            <Text style={{fontSize:'20px',color:'white'}}>{o}</Text>
                        </TouchableOpacity>
                    ))
                }
            </View>
        </View>
    );
}

export default Calculator;