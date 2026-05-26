import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import ToDoList from '../screens/ToDoList'
import { SCREENS } from '../constant/screenName'
import ToDoDetails from '../screens/ToDoDetails'

const Stack = createNativeStackNavigator()


const AppNav = () => {

    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName={SCREENS.TODO_LIST}>
                <Stack.Screen name={SCREENS.TODO_LIST} component={ToDoList}
                    options={{
                        title: 'My Todos',
                    }}
                />

                <Stack.Screen name={SCREENS.TODO_DETAILS} component={ToDoDetails}
                    options={{
                        title: 'Add/Update Task',
                    }}
                />

            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default AppNav