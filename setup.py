from setuptools import setup

setup(name='Actuality',
      version='dev',
      description="Real data makes a real difference",
      long_description=open('README.rst').read(),
      author='The Taarifa Organisation',
      author_email='taarifadev@gmail.com',
      url='http://actuality.taarifa.org',
      download_url='https://github.com/taarifa/Actuality',
      classifiers=[
          'Development Status :: 3 - Alpha',
          'Intended Audience :: Developers',
          'Intended Audience :: Science/Research',
          'License :: OSI Approved :: BSD License',
          'Operating System :: OS Independent',
          'Programming Language :: Python :: 2',
          'Programming Language :: Python :: 2.6',
          'Programming Language :: Python :: 2.7',
      ],
      packages=['actuality'],
      include_package_data=True,
      zip_safe=False,
      install_requires=[
          'TaarifaAPI @ git+https://github.com/taarifa/TaarifaAPI.git@5b772a45d1b6e0d75e328f5bc2b28831f8b6a6a9',
          'Flask-Script==2.0.5'
      ])
