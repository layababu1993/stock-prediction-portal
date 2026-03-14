from django.contrib.auth.models import User
from rest_framework import serializers

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8, style={'input_type': 'password'})   
    class Meta:
        model = User
        fields = ['username', 'email', 'password']    

    def create(self, validated_data):
        #User.obecrts.create  saves the password in plain text, so we need to use create_user method to hash the password
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        #we can also user = User.objects.create_user(**validated_data) but we need to make sure that the keys in validated_data match the fields in the User model
        return user    