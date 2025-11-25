/**
 * @copyright 2025 codewithsadee
 * @license Apache-2.0
 */

/**
 * Node Modules
 */

/**
 * Components
 */
import { Button } from "@/components/ui/button"

/**
 * Custom Modules
 */

/**
 * Assets
 */

/**
 * Constants
 */
import { socialLinks } from "@/constants"


export const Profile = () => {
    return (
        <aside className="max-w-3x1 border  m-6 border-neutral-600 bg-neutral-900 text-white p-6
                            rounded-lg lg:sticky lg:left-0 lg:top-6 lg:w-96">
            <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-x-10">
                    <h1 className="text-3xl font-bold"> Bryan Fidello </h1>

                    <p className="text-sm"> Data Scientist</p>
                </div>

                <img 
                src="./avatar.png"
                alt=""
                className="lg:w-96 rounded-2xl object-cover"
                />

                <div className="mt-6">
                    <p className="text-sm text-neutral-300">Specialization :</p>
                    <p className="text-lg capitalize">Machine Learning & Deep Learning</p>
                </div>
                <div>
                    <p className="text-sm text-neutral-300">Based in :</p>
                    <p className="text-lg capitalize"> Based in Jakarta, ID</p>
                </div>

                <div className="flex gap-3 pt-2 text-neutral-500">
                    {socialLinks.map((social, i) => {
                        const Icon = social.icon;

                        return (
                            <a 
                            key={i}
                            href={social.link}
                            className="hover:text-primary border-2 border-neutral-500 p-2 rounded-full hover:border-primary transition duration-200">
                                <Icon className="size-6" />
                            </a>
                        )

                    })}
                </div>

                <Button asChild className="mt-2" size="lg">
                    <a href="#contact">
                        Let's Work
                    </a>
                </Button>
            </div>
        </aside>
    )
}