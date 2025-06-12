import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
} from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
// @ts-ignore – type declarations added once module installed
// import appleAuth, {
//   AppleAuthRequestScope,
//   AppleAuthRequestOperation,
// } from '@invertase/react-native-apple-authentication';
// @ts-ignore – type declarations added once module installed
// import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

const CreateAnAccountScreen: React.FC = () => {
  const navigation = useNavigation();

  // Configure Google Sign-In once at mount
  // useEffect(() => {
  //   GoogleSignin.configure({
  //     webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com', // replace with real client id
  //     offlineAccess: true,
  //   });
  // }, []);

  const handleAppleSignIn = async () => {
    try {
      // const appleAuthRequestResponse = await appleAuth.performRequest({
      //   requestedOperation: AppleAuthRequestOperation.LOGIN,
      //   requestedScopes: [AppleAuthRequestScope.EMAIL, AppleAuthRequestScope.FULL_NAME],
      // });

      // const { user, email, identityToken } = appleAuthRequestResponse;

      // if (identityToken) {
      //   // TODO: send identityToken to backend to create / sign-in user
      //   // Example: await api.authWithApple({ identityToken })
      //   navigation.navigate('Dashboard' as never);
      // }
    } catch (error) {
      console.log('Apple sign-in error', error);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      // await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      // const userInfo = await GoogleSignin.signIn();
      // const idToken = userInfo.idToken;

      // if (idToken) {
      //   // TODO: send idToken to backend to create / sign-in user
      //   // Example: await api.authWithGoogle({ idToken })
      //   navigation.navigate('Dashboard' as never);
      // }
    } catch (error: any) {
      // if (error.code === statusCodes.SIGN_IN_CANCELLED) {
      //   // user cancelled
      // } else {
      //   console.log('Google sign-in error', error);
      // }
    }
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      {/* Top bar and back arrow */}
      <StyledView className="flex-row items-center px-4 pt-4 pb-2">
        <StyledTouchableOpacity onPress={() => navigation.goBack()} className="mr-2">
          <StyledText style={{ fontSize: 28, color: '#888' }}>{'←'}</StyledText>
        </StyledTouchableOpacity>
        <View style={{ flex: 1 }}>
          <View style={{ height: 16, justifyContent: 'center' }}>
            <View style={{ height: 16, borderRadius: 8, backgroundColor: '#FFBF2C', width: '100%' }} />
          </View>
        </View>
      </StyledView>

      {/* Title */}
      <StyledView className="px-6 mt-4 mb-8">
        <StyledText className="text-3xl font-bold text-black">Create an account</StyledText>
      </StyledView>

      {/* Sign-in buttons */}
      <StyledView className="flex-1 items-center justify-center w-full">
        {/* Apple Sign In */}
        <StyledTouchableOpacity
          onPress={handleAppleSignIn}
          className="w-11/12 max-w-md h-14 bg-black rounded-full flex-row items-center justify-center mb-4"
          activeOpacity={0.9}
        >
          <Image source={require('../../assets/apple-logo.png')} style={{ width: 22, height: 22, marginRight: 12, resizeMode: 'contain' }} />
          <StyledText className="text-white text-lg font-semibold">Sign in with Apple</StyledText>
        </StyledTouchableOpacity>

        {/* Google Sign In */}
        <StyledTouchableOpacity
          onPress={handleGoogleSignIn}
          className="w-11/12 max-w-md h-14 bg-white border border-black rounded-full flex-row items-center justify-center"
          activeOpacity={0.9}
        >
          <Image source={require('../../assets/google-logo.png')} style={{ width: 22, height: 22, marginRight: 12, resizeMode: 'contain', marginTop: 1 }} />
          <StyledText className="text-black text-lg font-semibold">Sign in with Google</StyledText>
        </StyledTouchableOpacity>
      </StyledView>
    </StyledSafeAreaView>
  );
};

export default CreateAnAccountScreen; 