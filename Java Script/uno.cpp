#include <iostream>
#include <string>

using namespace std;

void uno(string str){
    int size = str.size();
    for(int i = 0; i < size - 1 ; i += 2 ){
        if (str[i] != ' ' && str[i + 1] != ' '){
            swap(str[i], str[i + 1]);
        }
        

    }
    cout << str;

}

int main(){
    string st;
    cout<<"Enter: ";
    getline(cin, st);

    uno(st);
}