# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Song` and a `MediaItem` have an inheritance relationship because "a song is a type of media item". Meanwhile a team and player have a composition relationship because "a team has many players".

1. A `Car` class and an `Engine` class, where a car contains an engine
2. A `Dog` class and an `Animal` class, where a dog is a type of animal
3. A `Classroom` class and a `Student` class, where a classroom contains multiple students
4. A `Rectangle` class and a `Shape` class, where a rectangle is a type of shape
5. A `Computer` class and a `CPU` class, where a computer contains a CPU
6. A `Manager` class and an `Employee` class, where a manager is a type of employee

### Response 1

1. A `Car` class and an `Engine` class, where a car contains an engine, has a composition relationship, because "a car has an engine"
2. A `Dog` class and an `Animal` class, where a dog is a type of animal, is an inheritance relationship, because "a dog is a type of animal"
3. A `Classroom` class and a `Student` class, where a classroom contains multiple students, has a composition relationship, because "a classroom has students"
4. A `Rectangle` class and a `Shape` class, where a rectangle is a type of shape, is an inheritance relationship, because "a rectangle is a type of shape"
5. A `Computer` class and a `CPU` class, where a computer contains a CPU, is a composition relationship, because "a computer has a CPU"
6. A `Manager` class and an `Employee` class, where a manager is a type of employee, is a inheritance relationship, because "a manager is a type of employee"

---

## Question 2

In Problem 1, you are asked to implement a `Song`, `Podcast`, and `Audiobook` classes that all extend the `MediaItem` base class. Each class has their own `play()` method. This demonstrates **polymorphism**.

In your own words, explain what polymorphism means and why it is useful. Use the `MediaItem` example from this assignment to support your explanation.

### Response 2

`Polymorphism` in JavaScript is the idea of having **different objects** treated in the same **interface**, even if they may behave differently internally. It is useful to use polymorphism, because it allows us to create code that is _flexible_ and _reusable_. In the case of `MediaItem`, we create a method `play()` that has been defined in `MediaItem`. When we implement the classes `Song`, `Podcast`, and `Audiobook, which all extend the `MediaItem`base class, they all also have a`play()`method, and in each method for every given class, the contents of`play()` are modified, each having their unique output. This concept of all these classes sharing a method, while changing the content of each in every class, is polymorphism.

---

## Question 3

In JavaScript classes, properties and methods can be either **instance-level** or **static**.

a) What is the difference between an instance property and a static property?

b) Give an example of when you would want to use a static property or method instead of an instance property or method.

### Response 3

a) The different between an **instance** property and a **static** property, is that instance properties belong _specifically_ to the objects created from a class, each having their own unique data. Static properties, on the other hand, belong to the _class_ itself while also being shared by all the instances.

b) You would want to use a static property or method when you want data to be shared along all instances, for example if you want to create a `Car` class. Some property you would want to be static would be a trait every car would have, like number of wheels on a car, which would be 4. For this `Car` class, an example of an instance property would be the car color or speed, as these characteristics vary from car to car.
