import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { createAppContainer } from "react-navigation";
import { createMaterialTopTabNavigator } from "react-navigation-tabs";

import { ListCommercial } from "./ListeUtilisateurs";
import { ListVisiteurs } from "./ListeUtilisateurs";

const TabNavigator = createMaterialTopTabNavigator(
    {
        Commercials: {
            screen: ListCommercial,
            navigationOptions: {
                tabBarLabel: "Profile",
                showLabel: ({ focused }) => {
                    console.log(focused);
                    return focused ? true : false;
                },
                tabBarIcon: (tabInfo) => (
                    <Ionicons
                        name="ios-person-circle-outline"
                        size={tabInfo.focused ? 25 : 20}
                        color={tabInfo.tintColor}
                    />
                ),
            },
        },
        Visiteurs: {
            screen: ListVisiteurs,
            navigationOptions: {
                tabBarLabel: "Images",
                tabBarIcon: (tabInfo) => (
                    <Ionicons
                        name="ios-images-outline"
                        size={tabInfo.focused ? 24 : 20}
                        color={tabInfo.tintColor}
                    />
                ),
            },
        },
    },
    {
        tabBarOptions: {
            showIcon: true,

            style: {
                backgroundColor: "#006600",
                marginTop: 28,
            },
        },
    }
);

const Navigator = createAppContainer(TabNavigator);

export default function MainUsers() {
    return (
        <Navigator>
            <ProfileScreen />
        </Navigator>
    );
}