/**
 * AppNavigator — Stack navigator with all three screens.
 *
 * Screens:
 * - TransactionList (home/default)
 * - TransactionDetail
 * - AddTransaction
 */
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import TransactionListScreen from '../screens/TransactionListScreen';
import TransactionDetailScreen from '../screens/TransactionDetailScreen';
import AddTransactionScreen from '../screens/AddTransactionScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
    return (
        <Stack.Navigator
            initialRouteName="TransactionList"
            screenOptions={{
                headerStyle: {
                    backgroundColor: '#6c5ce7',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                    fontWeight: '700',
                    fontSize: 17,
                },
                contentStyle: {
                    backgroundColor: '#f5f5fa',
                },
                animation: 'slide_from_right',
            }}
        >
            <Stack.Screen
                name="TransactionList"
                component={TransactionListScreen}
                options={{
                    title: 'Expense Tracker',
                }}
            />
            <Stack.Screen
                name="TransactionDetail"
                component={TransactionDetailScreen}
                options={{
                    title: 'Transaction Details',
                }}
            />
            <Stack.Screen
                name="AddTransaction"
                component={AddTransactionScreen}
                options={{
                    title: 'Add Expense',
                    presentation: 'modal',
                }}
            />
        </Stack.Navigator>
    );
};

export default AppNavigator;
