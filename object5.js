const database = {
	studentsList: {
		'xamidullo': {
			name: "xamidullo",
			age: 33,
			id: 123,
			tolov: false
		}
	},

	create(user) {
        this.studentsList[user.name] = user
        return this.studentsList
	},

	read(name) {
        return this.studentsList[name] || "Bunday ismli shaxs mavjud emas."
	},


	 update(name, user) {
    if (this.studentsList[name]) {
      this.studentsList[name] = { ...this.studentsList[name], ...user }
      return this.studentsList[name]
    } else {
      return `${name} topilmadi!`
    }
    },


	delete(name) {
        if(this.studentsList[name]){
		delete this.studentsList[name]
        return `${name} ochirildi.`
        }
        else{
            return `${name} bunday user yoq`
        }
	}

}

database.create({
	name: "axrorbek",
	age: 18,
	id: 442,
	tolov: true 
})
console.log("qoshilgan foydalanuvchilar:>>",database.studentsList)



database.update("axrorbek", {
	name: "axrorbek",
	age: 20,
    id:442,
	tolov: false
})

console.log("foydalanuvchi malumotlari o'zgartirildi:>>",database.studentsList)

console.log("Shu foydalanuvchini o'qish:>>",database.read("xamidullo"))

console.log("Foydalanuvchi o'chirildi:>>",database.delete("xamidullo"))

console.log("Keyingi holati",database.studentsList)