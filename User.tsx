import { Image, Text, View } from "react-native";
import { IUser } from "./useFakeUserData";


export const User: React.FC<IUser> = (props) => {
    const {
        name,
        surname,
        avatar,
        email,
        messages
    } = props;

    return (
        <View style={{ width: '100%', flexDirection: 'row', height: 90 }}>
            <View style={{ flex: 2, justifyContent: 'center', alignItems: 'center' }}>
                <Image source={{ uri: avatar }} style={{ width: 60, height: 60, borderRadius: 30 }} />
            </View>

            <View style={{ flex: 4, justifyContent: 'center', alignItems: 'center' }}>
                <Text>{name}{surname}</Text>
                <Text style={{ color: 'gray', fontSize: 14 }}>{email}</Text>

            </View>




            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>

                {
                    messages>0&&
                    <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: '#25D366', justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontWeight: 'bold', color: 'white' }}>{messages}</Text>
                </View>
                }

            </View>
        </View>
    )
}