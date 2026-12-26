import {useState} from "react";
import {View, Text, Pressable} from "react-native";
import {tasks, toggle} from "shared-jinjs";

export default function App() {
  const [done, setDone] = useState<string[]>([]);
  return <View style={{flex:1, padding:24, paddingTop:90, backgroundColor:"#f3f3ed"}}>
    <Text style={{fontSize:28, fontWeight:"bold", color:"#153e36"}}>今日の仕事</Text>
    <Text style={{marginVertical:24}}>{done.length} / {tasks.length} 完了</Text>
    {tasks.map(task => <Pressable key={task} accessibilityRole="checkbox"
      accessibilityState={{checked:done.includes(task)}}
      onPress={()=>setDone(prev=>toggle(prev,task))}
      style={{padding:20, marginBottom:12, borderRadius:16, backgroundColor:"white"}}>
      <Text>{done.includes(task) ? "☑" : "□"}　{task}</Text>
    </Pressable>)}
  </View>;
}
