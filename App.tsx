import { Dimensions, Image, ImageBackground, StyleSheet, Text, useWindowDimensions, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { scale, verticalScale, moderateScale } from 'react-native-size-matters'
import { wp } from './width'
import { hp } from './height'

// const { width, height } = Dimensions.get('window');
const App = () => {
    // const { width, height } = useWindowDimensions();

    return (
        <SafeAreaView style={styles.container}>
            <ImageBackground
                source={{ uri: 'https://plus.unsplash.com/premium_photo-1675745329954-9639d3b74bbf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
            >

                <View style={[
                    styles.box,
                    // { width: width * 0.5, height: height * 0.5 }
                ]}>
                    {/* <Text>Hello World</Text> */}

                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
                        style={styles.img}
                        resizeMode='cover'
                    />
                </View>
            </ImageBackground>
        </SafeAreaView>
    )
}

export default App

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: '#c9c9c9'
    },
    box: {

        // USING DIMENSION
        // width: width * 0.5,
        // height: height * 0.5,

        // USING LIBRARY
        // width: scale(330),
        // height: verticalScale(400),


        // USING PROFESSIONAL
        width: wp(100),
        height: hp(100),
        // backgroundColor: 'red',
        // padding: 40,
        padding: moderateScale(40),
        alignItems: 'center',
        // justifyContent: 'center'
    },
    img: {
        width: wp(80),
        aspectRatio: 16 / 9,
        backgroundColor: 'green'
    }
})